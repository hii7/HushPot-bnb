// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FhevmHCUMeter} from "@fhevm/forge/IFhevm.sol";
import {externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";
import {HushPot} from "../src/HushPot.sol";
import {TestUsdc} from "../src/mocks/TestUsdc.sol";
import {ConfidentialWrapper} from "../src/routes/ConfidentialWrapper.sol";
import {HushPotFixture} from "./HushPotFixture.sol";

contract LiveTokenTest is HushPotFixture {
    function setUp() public override {
        super.setUp();
        if (!vm.envOr("LIVE_TOKEN", false)) return;
        fhevm.createSelectFork(getFhevmChain("testnet", "bnb_smart_chain_testnet"));
        usdc = TestUsdc(0xF468c93b4F9c5Fc72698d0674B7C5c61ceD124DC);
        token = ConfidentialWrapper(0xbD875FBC6048461f703691793049Da082CeF9e78);
        forkUnknown(token.confidentialTotalSupply(), uint64(usdc.balanceOf(address(token))));
        pot = new HushPot(IERC7984(address(token)));
        _shield(owner, 20_000 * USDC);
    }

    function test_payrollWithTheDeployedToken() public {
        vm.skip(!vm.envOr("LIVE_TOKEN", false));
        uint256 flowId = _payroll(5_000 * USDC);
        _approve(flowId);
        HushPot.Strategy memory strategy = _strategy(flowId);
        (externalEuint64[] memory amounts, bytes memory proof) = _seal(_bill(501 * USDC), agent);
        resetHCU();
        vm.prank(agent);
        pot.run(flowId, strategy, amounts, proof);
        FhevmHCUMeter memory meter = lastHCU();
        emit log_named_uint("HCU per transaction", meter.transaction);
        emit log_named_uint("HCU depth", meter.maxHandle);
        assertEq(_balance(budi), 1_200 * USDC);
        assertEq(_balance(store), 0);
        assertEq(_potOf(flowId), 1_370 * USDC);
    }
}
