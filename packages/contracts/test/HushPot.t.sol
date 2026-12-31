// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {euint256, euint64, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {FhevmHCUMeter} from "@fhevm/forge/IFhevm.sol";
import {HushPot} from "../src/HushPot.sol";
import {HushPotFixture} from "./HushPotFixture.sol";

contract HushPotTest is HushPotFixture {
    function test_agentPaysEveryone() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        uint256 runId = _run(agent, flowId, _bill(420 * USDC));

        assertEq(_balance(budi), 1_200 * USDC);
        assertEq(_balance(sari), 1_450 * USDC);
        assertEq(_balance(joko), 980 * USDC);
        assertEq(_balance(store), 420 * USDC);
        assertEq(_potOf(flowId), 950 * USDC);
        assertTrue(pot.getRun(flowId, runId).byAgent);
        assertEq(pot.getRun(flowId, runId).blockNumber, block.number);
    }

    function test_exactlyAtTheCapPaysInFull() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        _run(agent, flowId, _bill(500 * USDC));
        assertEq(_balance(store), 500 * USDC);
    }

    function test_oneUnitAboveTheCapPaysZeroAndOthersStillGetPaid() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        uint256 runId = _run(agent, flowId, _bill(500 * USDC + 1));
        assertEq(_balance(store), 0);
        assertEq(_balance(joko), 980 * USDC);
        assertEq(plaintextOf(pot.getRun(flowId, runId).paid[3]), 0);
        assertEq(plaintextOf(pot.getRun(flowId, runId).requested[3]), 500 * USDC + 1);
    }

    function test_shortPotSkipsOnlyWhatItCannotCover() public {
        uint256 flowId = _payroll(2_200 * USDC);
        _approve(flowId);
        _run(agent, flowId, _bill(20 * USDC));
        assertEq(_balance(budi), 1_200 * USDC);
        assertEq(_balance(sari), 0);
        assertEq(_balance(joko), 980 * USDC);
        assertEq(_balance(store), 20 * USDC);
        assertEq(_potOf(flowId), 0);
    }

    function test_anyChangeToTheStrategyCancelsTheRun() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        strategy.steps[3].target = stranger;
        _expectWrongStrategy(flowId, strategy);

        strategy = _strategy(flowId);
        strategy.steps[0].rule = HushPot.Rule.Capped;
        _expectWrongStrategy(flowId, strategy);

        strategy = _strategy(flowId);
        strategy.agent = stranger;
        _expectWrongStrategy(flowId, strategy);

        strategy = _strategy(flowId);
        strategy.expiresAt += 1;
        _expectWrongStrategy(flowId, strategy);

        strategy = _strategy(flowId);
        strategy.interval = 0;
        _expectWrongStrategy(flowId, strategy);
    }

    function test_strategyStaysSealedUntilARun() public {
        vm.recordLogs();
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        bytes memory visible = abi.encode(pot.getFlow(flowId), vm.getRecordedLogs());
        address[6] memory hidden = [agent, accountant, budi, sari, joko, store];
        for (uint256 i = 0; i < hidden.length; ++i) assertFalse(_mentions(visible, hidden[i]));
        assertTrue(_mentions(visible, owner));

        euint256 key = pot.getFlow(flowId).strategyKey;
        assertEq(pot.getFlow(flowId).sealedStrategy, SEALED_STRATEGY);
        assertEq(decrypt(key, address(pot), ownerKey), STRATEGY_KEY);
        assertTrue(pot.canOpenStrategy(flowId, owner));
        assertFalse(pot.canOpenStrategy(flowId, accountant));
        assertFalse(pot.canOpenStrategy(flowId, agent));

        _run(agent, flowId, _bill(1));
        assertTrue(pot.canOpenStrategy(flowId, accountant));
        assertEq(decrypt(key, address(pot), accountantKey), STRATEGY_KEY);
        assertFalse(pot.canOpenStrategy(flowId, agent));
        assertFalse(pot.canOpenStrategy(flowId, budi));
        assertFalse(pot.canOpenStrategy(flowId, stranger));
        assertFalse(pot.canOpenStrategy(flowId + 1, owner));
    }

    function test_unusedStepsLookLikeUsedOnes() public {
        uint256 flowId = _payroll(0);
        euint64[5] memory limits = pot.getFlow(flowId).limits;
        for (uint256 i = 0; i < 5; ++i) assertTrue(euint64.unwrap(limits[i]) != 0);
        assertEq(plaintextOf(limits[4]), 0);
    }

    function test_strangerCannotRun() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        _expectRunFails(stranger, flowId, HushPot.NotAllowed.selector);
    }

    function test_needsApprovalEachTime() public {
        disableHCUDepthLimit();
        uint256 flowId = _payroll(10_000 * USDC);
        _expectRunFails(agent, flowId, HushPot.NeedsApproval.selector);
        _approve(flowId);
        _run(agent, flowId, _bill(1));
        vm.warp(block.timestamp + INTERVAL);
        _expectRunFails(agent, flowId, HushPot.NeedsApproval.selector);
        _approve(flowId);
        _run(agent, flowId, _bill(1));
        assertEq(_balance(budi), 2_400 * USDC);
    }

    function test_tooEarly() public {
        uint256 flowId = _payroll(10_000 * USDC);
        _approve(flowId);
        _run(agent, flowId, _bill(1));
        _approve(flowId);
        uint256 availableAt = block.timestamp + INTERVAL;
        vm.warp(availableAt - 1);
        HushPot.Strategy memory strategy = _strategy(flowId);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(_bill(1), agent);
        vm.expectRevert(abi.encodeWithSelector(HushPot.TooEarly.selector, availableAt));
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
    }

    function test_expired() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        vm.warp(block.timestamp + 365 days);
        _expectRunFails(agent, flowId, HushPot.Expired.selector);
    }

    function test_revokedStopsRunsAndReturnsThePot() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        vm.prank(owner);
        pot.revoke(flowId);
        _expectRunFails(agent, flowId, HushPot.Revoked.selector);
        uint64 before = _balance(owner);
        vm.prank(owner);
        pot.withdraw(flowId);
        assertEq(_balance(owner), before + 5_000 * USDC);
        assertEq(_potOf(flowId), 0);
    }

    function test_agentCannotUseOwnerControls() public {
        uint256 flowId = _payroll(5_000 * USDC);
        vm.startPrank(agent);
        vm.expectRevert(HushPot.NotOwner.selector);
        pot.approveNext(flowId);
        vm.expectRevert(HushPot.NotOwner.selector);
        pot.revoke(flowId);
        vm.expectRevert(HushPot.NotOwner.selector);
        pot.withdraw(flowId);
        vm.stopPrank();
    }

    function test_onlyOwnerCanFundAndOnlyWithTheRealToken() public {
        uint256 flowId = _payroll(0);
        _shield(stranger, 10 * USDC);
        (externalEuint64 value, bytes memory proof) = encryptUint64(10 * USDC, address(token), stranger);
        vm.expectRevert(HushPot.NotOwner.selector);
        vm.prank(stranger);
        token.confidentialTransferAndCall(address(pot), value, proof, abi.encode(flowId));

        vm.expectRevert(HushPot.UnknownToken.selector);
        vm.prank(owner);
        pot.onConfidentialTransferReceived(owner, owner, euint64.wrap(0), abi.encode(flowId));
    }

    function test_fundingMoreThanTheBalanceAddsNothing() public {
        uint256 flowId = _payroll(0);
        _fund(owner, flowId, 20_001 * USDC);
        assertEq(_potOf(flowId), 0);
        assertEq(_balance(owner), 20_000 * USDC);
    }

    function test_potsNeverMix() public {
        uint256 first = _payroll(5_000 * USDC);
        uint256 second = _payroll(100 * USDC);
        _approve(second);
        _run(agent, second, _bill(50 * USDC));
        assertEq(_potOf(first), 5_000 * USDC);
        assertEq(_potOf(second), 50 * USDC);
        assertEq(_balance(budi), 0);
    }

    function test_wrongNumberOfAmounts() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        vm.expectRevert(HushPot.WrongAmountCount.selector);
        vm.prank(agent);
        pot.run(flowId, strategy, new externalEuint64[](0), "");

        uint64[] memory bills = new uint64[](2);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(bills, agent);
        vm.expectRevert(HushPot.WrongAmountCount.selector);
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
    }

    function test_ownerReadsEverythingAccountantReadsPaymentsAgentReadsNothing() public {
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        uint256 runId = _run(agent, flowId, _bill(420 * USDC));
        HushPot.Run memory record = pot.getRun(flowId, runId);
        euint64[5] memory limits = pot.getFlow(flowId).limits;
        euint64 remaining = pot.getFlow(flowId).pot;

        assertEq(decrypt(remaining, address(pot), ownerKey), 950 * USDC);
        assertEq(decrypt(limits[3], address(pot), ownerKey), 500 * USDC);
        assertEq(decrypt(record.paid[0], address(pot), accountantKey), 1_200 * USDC);
        assertEq(decrypt(record.requested[3], address(pot), accountantKey), 420 * USDC);

        assertFalse(_canRead(remaining, accountant));
        assertFalse(_canRead(limits[3], accountant));
        for (uint256 i = 0; i < 4; ++i) {
            assertFalse(_canRead(limits[i], agent));
            assertFalse(_canRead(record.paid[i], agent));
            assertFalse(_canRead(record.paid[i], stranger));
        }
        assertFalse(_canRead(remaining, agent));
        assertTrue(_canRead(record.paid[0], budi));
        assertFalse(_canRead(record.paid[1], budi));
    }

    function test_unsafeStrategiesNeverRunAndTheMoneyComesBack() public {
        _expectUnsafe(new HushPot.Step[](0));
        HushPot.Step[] memory six = new HushPot.Step[](6);
        for (uint256 i = 0; i < 6; ++i) six[i] = _step(HushPot.Rule.Fixed, budi);
        _expectUnsafe(six);
        address[3] memory targets = [address(0), address(pot), address(token)];
        for (uint256 i = 0; i < 3; ++i) {
            HushPot.Step[] memory one = new HushPot.Step[](1);
            one[0] = _step(HushPot.Rule.Fixed, targets[i]);
            _expectUnsafe(one);
        }
    }

    function test_fiveCappedStepsStayUnderTheNetworkLimits() public {
        HushPot.Step[] memory steps = new HushPot.Step[](5);
        uint64[] memory limits = new uint64[](5);
        uint64[] memory bills = new uint64[](5);
        for (uint160 i = 0; i < 5; ++i) {
            steps[i] = _step(HushPot.Rule.Capped, address(0xBEEF00 + i));
            (limits[i], bills[i]) = (100 * USDC, 99 * USDC);
        }
        uint256 flowId = _create(owner, steps, limits);
        _fund(owner, flowId, 500 * USDC);
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(bills, agent);
        resetHCU();
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
        FhevmHCUMeter memory meter = lastHCU();
        emit log_named_uint("HCU per transaction", meter.transaction);
        emit log_named_uint("HCU depth", meter.maxHandle);
        assertLt(meter.transaction, 20_000_000);
        assertLt(meter.maxHandle, 5_000_000);
    }

    function _expectWrongStrategy(uint256 flowId, HushPot.Strategy memory strategy) private {
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(_bill(100 * USDC), agent);
        vm.expectRevert(HushPot.WrongStrategy.selector);
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
    }

    function _expectUnsafe(HushPot.Step[] memory steps) private {
        uint256 flowId = _create(owner, steps, new uint64[](0));
        _fund(owner, flowId, 10 * USDC);
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        vm.expectRevert(HushPot.InvalidFlow.selector);
        vm.prank(agent);
        pot.run(flowId, strategy, new externalEuint64[](0), "");
        vm.prank(owner);
        pot.withdraw(flowId);
        assertEq(_balance(owner), 20_000 * USDC);
    }

    function _mentions(bytes memory data, address account) private pure returns (bool) {
        bytes20 wanted = bytes20(account);
        for (uint256 i = 0; i + 20 <= data.length; ++i) {
            bytes20 found;
            assembly {
                found := mload(add(add(data, 32), i))
            }
            if (found == wanted) return true;
        }
        return false;
    }

    function _expectRunFails(address runner, uint256 flowId, bytes4 reason) private {
        HushPot.Strategy memory strategy = _strategy(flowId);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(_bill(1), runner);
        vm.expectRevert(reason);
        vm.prank(runner);
        pot.run(flowId, strategy, amounts, proof);
    }

    function _canRead(euint64 handle, address reader) private view returns (bool) {
        (bool ok, bytes memory data) = ACL.staticcall(
            abi.encodeWithSignature("persistAllowed(bytes32,address)", euint64.unwrap(handle), reader)
        );
        return ok && abi.decode(data, (bool));
    }

    address private constant ACL = 0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D;
}
