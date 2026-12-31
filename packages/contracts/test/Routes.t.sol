// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, euint64, externalEuint256, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {BatcherConfidential} from "@openzeppelin/confidential-contracts/finance/BatcherConfidential.sol";
import {IERC20} from "@openzeppelin/contracts/interfaces/IERC20.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {FhevmHCUMeter} from "@fhevm/forge/IFhevm.sol";
import {HushPot} from "../src/HushPot.sol";
import {ISwapRouter} from "../src/interfaces/ISwapRouter.sol";
import {SimulatedYieldVault} from "../src/mocks/SimulatedYieldVault.sol";
import {ConfidentialWrapper} from "../src/routes/ConfidentialWrapper.sol";
import {EarnBatcher} from "../src/routes/EarnBatcher.sol";
import {FlowBatcher} from "../src/routes/FlowBatcher.sol";
import {SwapBatcher} from "../src/routes/SwapBatcher.sol";
import {HushPotFixture} from "./HushPotFixture.sol";
import {PotThief} from "./PotThief.sol";

contract TestBnb is ERC20("Wrapped BNB", "WBNB") {
    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}

contract FixedPriceRouter is ISwapRouter {
    bool public closed;

    function close() external {
        closed = true;
    }

    function swapExactTokensForTokens(
        uint256 amountIn,
        uint256,
        address[] calldata path,
        address to,
        uint256
    ) external returns (uint256[] memory amounts) {
        require(!closed);
        IERC20(path[0]).transferFrom(msg.sender, address(this), amountIn);
        TestBnb(path[1]).mint(to, amountIn * 1e12 / 500);
        return amounts;
    }
}

contract RoutesTest is HushPotFixture {
    ConfidentialWrapper private _bnb;
    ConfidentialWrapper private _shares;
    FixedPriceRouter private _router;
    SwapBatcher private _swap;
    EarnBatcher private _earn;

    function setUp() public override {
        super.setUp();
        _bnb = new ConfidentialWrapper(new TestBnb(), "Confidential BNB", "cBNB");
        _router = new FixedPriceRouter();
        _swap = new SwapBatcher(pot, token, _bnb, _router);
        _shares = new ConfidentialWrapper(new SimulatedYieldVault(usdc), "Confidential Vault Share", "chpUSDC");
        _earn = new EarnBatcher(pot, token, _shares);
    }

    function test_swapGoesToTheFlowOwner() public {
        uint256 flowId = _routeFlow(owner, address(_swap));
        uint256 runId = _run(agent, flowId, _bill(300 * USDC));
        assertEq(pot.getRun(flowId, runId).batches[0], 1);
        assertEq(_potOf(flowId), 700 * USDC);
        assertEq(plaintextOf(_swap.deposits(1, owner)), 300 * USDC);

        _settleBatch(_swap);
        assertFalse(_swap.closed(1, owner));
        _swap.claim(1, owner);
        assertTrue(_swap.closed(1, owner));
        assertEq(plaintextOf(_bnb.confidentialBalanceOf(owner)), 600_000);
    }

    function test_twoOwnersShareOneBatchFairly() public {
        _shield(stranger, 1_000 * USDC);
        _run(agent, _routeFlow(owner, address(_swap)), _bill(300 * USDC));
        _run(agent, _routeFlow(stranger, address(_swap)), _bill(100 * USDC));
        _settleBatch(_swap);
        _swap.claim(1, owner);
        _swap.claim(1, stranger);
        assertEq(plaintextOf(_bnb.confidentialBalanceOf(owner)), 600_000);
        assertEq(plaintextOf(_bnb.confidentialBalanceOf(stranger)), 200_000);
    }

    function test_aboveTheCapNeverJoinsTheBatch() public {
        uint256 flowId = _routeFlow(owner, address(_swap));
        _run(agent, flowId, _bill(1_001 * USDC));
        assertEq(plaintextOf(_swap.deposits(1, owner)), 0);
        assertEq(_potOf(flowId), 1_000 * USDC);
    }

    function test_failedSwapGivesTheMoneyBack() public {
        uint256 flowId = _routeFlow(owner, address(_swap));
        uint64 before = _balance(owner);
        _run(agent, flowId, _bill(300 * USDC));
        _router.close();
        _settleBatch(_swap);
        assertEq(uint8(_swap.batchState(1)), uint8(BatcherConfidential.BatchState.Canceled));
        vm.prank(owner);
        _swap.quit(1);
        assertEq(_balance(owner), before + 300 * USDC);
    }

    function test_earnBuysVaultShares() public {
        uint256 flowId = _routeFlow(owner, address(_earn));
        _run(agent, flowId, _bill(400 * USDC));
        _settleBatch(_earn);
        _earn.claim(1, owner);
        assertEq(plaintextOf(_shares.confidentialBalanceOf(owner)), 400 * USDC);
        SimulatedYieldVault vault = SimulatedYieldVault(_shares.underlying());
        vm.warp(block.timestamp + 365 days);
        vault.accrue();
        assertEq(vault.totalAssets(), 416 * USDC);
    }

    function test_ownerCannotDrainOtherPotsByReentering() public {
        _payroll(5_000 * USDC);
        PotThief thief = new PotThief(pot);
        _shield(address(thief), 100 * USDC);

        HushPot.Step[] memory steps = new HushPot.Step[](1);
        steps[0] = HushPot.Step(HushPot.Action.Route, HushPot.Rule.Capped, address(thief));
        HushPot.Strategy memory strategy = _plan(steps);
        (externalEuint256 key, externalEuint64[5] memory limits, bytes memory proof) = _sealFlow(_bill(100 * USDC), address(thief));
        uint256 flowId = thief.create(keccak256(abi.encode(strategy)), key, limits, proof);
        _fund(address(thief), flowId, 100 * USDC);

        (externalEuint64[] memory amounts, bytes memory amountProof) = _seal(_bill(100 * USDC), address(thief));
        resetHCU();
        thief.run(strategy, amounts, amountProof);
        assertTrue(thief.blocked());
        assertEq(_balance(address(thief)), 100 * USDC);
        assertEq(_balance(address(pot)), 5_000 * USDC);
    }

    function test_heaviestAllowedFlowStaysUnderTheNetworkLimits() public {
        uint256 flowId = _create(owner, _mixed(2, 2), _amounts(4, 10 * USDC));
        _fund(owner, flowId, 50 * USDC);
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(_amounts(4, 9 * USDC), agent);
        resetHCU();
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
        FhevmHCUMeter memory meter = lastHCU();
        emit log_named_uint("HCU per transaction", meter.transaction);
        emit log_named_uint("HCU depth", meter.maxHandle);
        assertLt(meter.transaction, 20_000_000);
        assertLt(meter.maxHandle, 5_000_000);
    }

    function test_tooHeavyFlowsNeverRun() public {
        _expectTooHeavy(_mixed(3, 0));
        _expectTooHeavy(_mixed(2, 3));
    }

    function _expectTooHeavy(HushPot.Step[] memory steps) private {
        uint256 flowId = _create(owner, steps, _amounts(steps.length, 1));
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(_amounts(steps.length, 1), agent);
        vm.expectRevert(HushPot.InvalidFlow.selector);
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
    }

    function _mixed(uint256 routes, uint256 pays) private view returns (HushPot.Step[] memory steps) {
        steps = new HushPot.Step[](routes + pays);
        for (uint256 i = 0; i < steps.length; ++i) {
            steps[i] = _step(HushPot.Rule.Capped, i < routes ? address(_swap) : budi);
            if (i < routes) steps[i].action = HushPot.Action.Route;
        }
    }

    function _amounts(uint256 count, uint64 amount) private pure returns (uint64[] memory amounts) {
        amounts = new uint64[](count);
        for (uint256 i = 0; i < count; ++i) amounts[i] = amount;
    }

    function _routeFlow(address creator, address route) private returns (uint256 flowId) {
        HushPot.Step[] memory steps = new HushPot.Step[](1);
        steps[0] = HushPot.Step(HushPot.Action.Route, HushPot.Rule.Capped, route);
        flowId = _create(creator, steps, _bill(1_000 * USDC));
        _fund(creator, flowId, 1_000 * USDC);
        _approve(flowId);
    }

    function _settleBatch(FlowBatcher batcher) private {
        uint256 batchId = batcher.currentBatchId();
        resetHCU();
        batcher.dispatchBatch();
        euint64 total = token.unwrapAmount(batcher.unwrapRequestId(batchId));
        (uint64 clear, bytes memory proof) = decryptPublicWithSignatures(total);
        batcher.dispatchBatchCallback(batchId, clear, proof);
        resetHCU();
    }
}
