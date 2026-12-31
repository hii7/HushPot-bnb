// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, euint64, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {FheType} from "@fhevm/solidity/lib/FheType.sol";
import {TestFhevm} from "@fhevm/forge/TestFhevm.sol";
import {TypedValue} from "@fhevm/forge/TypedValue.sol";
import {EncryptedInput, LibEncryptedInput} from "@fhevm/forge/LibEncryptedInput.sol";
import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";
import {HushPot} from "../src/HushPot.sol";
import {TestUsdc} from "../src/mocks/TestUsdc.sol";
import {ConfidentialWrapper} from "../src/routes/ConfidentialWrapper.sol";

abstract contract HushPotFixture is TestFhevm {
    using LibEncryptedInput for EncryptedInput;

    uint64 internal constant USDC = 1e6;
    uint32 internal constant INTERVAL = 30 days;

    TestUsdc internal usdc;
    ConfidentialWrapper internal token;
    HushPot internal pot;

    address internal agent = makeAddr("agent");
    address internal budi = makeAddr("budi");
    address internal sari = makeAddr("sari");
    address internal joko = makeAddr("joko");
    address internal store = makeAddr("store");
    address internal stranger = makeAddr("stranger");
    address internal owner;
    uint256 internal ownerKey;
    address internal accountant;
    uint256 internal accountantKey;

    function setUp() public virtual override {
        super.setUp();
        (owner, ownerKey) = makeAddrAndKey("owner");
        (accountant, accountantKey) = makeAddrAndKey("accountant");
        usdc = new TestUsdc();
        token = new ConfidentialWrapper(usdc, "Confidential USDC", "cUSDC");
        pot = new HushPot(IERC7984(address(token)));
        _shield(owner, 20_000 * USDC);
    }

    function _shield(address account, uint64 amount) internal {
        usdc.mint(account, amount);
        vm.startPrank(account);
        usdc.approve(address(token), amount);
        token.wrap(account, amount);
        vm.stopPrank();
    }

    function _seal(uint64[] memory amounts, address sender) internal returns (externalEuint64[] memory sealed_, bytes memory proof) {
        TypedValue[] memory values = new TypedValue[](amounts.length);
        for (uint256 i = 0; i < amounts.length; ++i) values[i] = TypedValue(uint8(FheType.Uint64), amounts[i]);
        EncryptedInput memory input = encryptValues(values, address(pot), sender);
        sealed_ = new externalEuint64[](amounts.length);
        for (uint256 i = 0; i < amounts.length; ++i) sealed_[i] = input.externalEuint64At(i);
        proof = input.inputProof();
    }

    function _create(address creator, HushPot.StepInput[] memory steps, uint64[] memory limits) internal returns (uint256 flowId) {
        (externalEuint64[] memory sealed_, bytes memory proof) = _seal(limits, creator);
        for (uint256 i = 0; i < steps.length; ++i) steps[i].limit = sealed_[i];
        vm.prank(creator);
        flowId = pot.createFlow(agent, accountant, uint48(block.timestamp + 365 days), INTERVAL, steps, proof);
    }

    function _step(HushPot.Rule rule, address target) internal pure returns (HushPot.StepInput memory) {
        return HushPot.StepInput(HushPot.Action.Pay, rule, target, externalEuint64.wrap(0));
    }

    function _fund(address from, uint256 flowId, uint64 amount) internal {
        (externalEuint64 value, bytes memory proof) = encryptUint64(amount, address(token), from);
        vm.prank(from);
        token.confidentialTransferAndCall(address(pot), value, proof, abi.encode(flowId));
    }

    function _approve(uint256 flowId) internal {
        vm.prank(pot.getFlow(flowId).owner);
        pot.approveNext(flowId);
    }

    function _targets(uint256 flowId) internal view returns (address[] memory targets) {
        HushPot.Step[] memory steps = pot.getSteps(flowId);
        targets = new address[](steps.length);
        for (uint256 i = 0; i < steps.length; ++i) targets[i] = steps[i].target;
    }

    function _run(address runner, uint256 flowId, uint64[] memory bills) internal returns (uint256) {
        address[] memory targets = _targets(flowId);
        externalEuint64[] memory amounts = new externalEuint64[](0);
        bytes memory proof;
        if (bills.length > 0) (amounts, proof) = _seal(bills, runner);
        resetHCU();
        vm.prank(runner);
        return pot.run(flowId, targets, amounts, proof);
    }

    function _payroll(uint64 funding) internal returns (uint256 flowId) {
        HushPot.StepInput[] memory steps = new HushPot.StepInput[](4);
        steps[0] = _step(HushPot.Rule.Fixed, budi);
        steps[1] = _step(HushPot.Rule.Fixed, sari);
        steps[2] = _step(HushPot.Rule.Fixed, joko);
        steps[3] = _step(HushPot.Rule.Capped, store);
        uint64[] memory limits = new uint64[](4);
        (limits[0], limits[1], limits[2], limits[3]) = (1_200 * USDC, 1_450 * USDC, 980 * USDC, 500 * USDC);
        flowId = _create(owner, steps, limits);
        if (funding > 0) _fund(owner, flowId, funding);
    }

    function _bill(uint64 amount) internal pure returns (uint64[] memory bills) {
        bills = new uint64[](1);
        bills[0] = amount;
    }

    function _balance(address account) internal returns (uint64) {
        euint64 handle = token.confidentialBalanceOf(account);
        return FHE.isInitialized(handle) ? plaintextOf(handle) : 0;
    }

    function _potOf(uint256 flowId) internal returns (uint64) {
        return plaintextOf(pot.getFlow(flowId).pot);
    }
}
