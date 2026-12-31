// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, ebool, euint64, euint256, externalEuint64, externalEuint256} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaBscConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";
import {IERC7984Receiver} from "@openzeppelin/confidential-contracts/interfaces/IERC7984Receiver.sol";
import {ReentrancyGuardTransient} from "@openzeppelin/contracts/utils/ReentrancyGuardTransient.sol";
import {IBatchRoute} from "./interfaces/IBatchRoute.sol";
import {IPayerSource} from "./interfaces/IPayerSource.sol";

contract HushPot is ZamaBscConfig, ReentrancyGuardTransient, IERC7984Receiver, IPayerSource {
    uint256 public constant MAX_STEPS = 5;
    uint256 public constant MAX_ROUTES = 2;
    uint256 public constant MAX_WEIGHT = 6;

    enum Action {
        Pay,
        Route
    }

    enum Rule {
        Fixed,
        Capped
    }

    struct Step {
        Action action;
        Rule rule;
        address target;
    }

    struct Strategy {
        address agent;
        address accountant;
        uint48 expiresAt;
        uint32 interval;
        Step[] steps;
        bytes32 salt;
    }

    struct Flow {
        address owner;
        uint48 createdAt;
        uint48 lastRunAt;
        uint32 runCount;
        bool approved;
        bool revoked;
        bytes32 strategyHash;
        euint256 strategyKey;
        euint64 pot;
        euint64[MAX_STEPS] limits;
        bytes sealedStrategy;
    }

    struct Run {
        uint48 startedAt;
        uint64 blockNumber;
        bool byAgent;
        euint64[] requested;
        euint64[] paid;
        uint256[] batches;
    }

    IERC7984 public immutable token;
    address public payer;
    uint256 public flowCount;

    mapping(uint256 flowId => Flow) private _flows;
    mapping(uint256 flowId => mapping(uint256 runId => Run)) private _runs;
    mapping(address owner => uint256[]) private _ownedBy;

    event FlowCreated(uint256 indexed flowId, address indexed owner);
    event PotFunded(uint256 indexed flowId);
    event PotWithdrawn(uint256 indexed flowId);
    event RunApproved(uint256 indexed flowId);
    event FlowRun(uint256 indexed flowId, uint256 indexed runId, bool byAgent);
    event FlowRevoked(uint256 indexed flowId);

    error FlowNotFound();
    error NotOwner();
    error NotAllowed();
    error InvalidFlow();
    error Revoked();
    error Expired();
    error TooEarly(uint256 availableAt);
    error NeedsApproval();
    error WrongStrategy();
    error WrongAmountCount();
    error UnknownToken();

    modifier onlyOwner(uint256 flowId) {
        address owner = _flows[flowId].owner;
        if (owner == address(0)) revert FlowNotFound();
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    constructor(IERC7984 token_) {
        token = token_;
    }

    function createFlow(
        bytes32 strategyHash,
        bytes calldata sealedStrategy,
        externalEuint256 strategyKey,
        externalEuint64[MAX_STEPS] calldata limits,
        bytes calldata proof
    ) external returns (uint256 flowId) {
        flowId = ++flowCount;
        Flow storage flow = _flows[flowId];
        flow.owner = msg.sender;
        flow.createdAt = uint48(block.timestamp);
        flow.strategyHash = strategyHash;
        flow.sealedStrategy = sealedStrategy;
        flow.strategyKey = FHE.fromExternal(strategyKey, proof);
        FHE.allowThis(flow.strategyKey);
        FHE.allow(flow.strategyKey, msg.sender);
        _setPot(flow, FHE.asEuint64(0));

        for (uint256 i = 0; i < MAX_STEPS; ++i) {
            euint64 limit = FHE.fromExternal(limits[i], proof);
            FHE.allowThis(limit);
            FHE.allow(limit, msg.sender);
            flow.limits[i] = limit;
        }

        _ownedBy[msg.sender].push(flowId);
        emit FlowCreated(flowId, msg.sender);
    }

    function onConfidentialTransferReceived(
        address,
        address from,
        euint64 amount,
        bytes calldata data
    ) external nonReentrant returns (ebool accepted) {
        if (msg.sender != address(token)) revert UnknownToken();
        uint256 flowId = abi.decode(data, (uint256));
        Flow storage flow = _flows[flowId];
        if (flow.owner == address(0)) revert FlowNotFound();
        if (from != flow.owner) revert NotOwner();
        if (flow.revoked) revert Revoked();

        _setPot(flow, FHE.add(flow.pot, amount));
        emit PotFunded(flowId);

        accepted = FHE.asEbool(true);
        FHE.allowTransient(accepted, msg.sender);
    }

    function approveNext(uint256 flowId) external onlyOwner(flowId) {
        Flow storage flow = _flows[flowId];
        if (flow.revoked) revert Revoked();
        flow.approved = true;
        emit RunApproved(flowId);
    }

    function run(
        uint256 flowId,
        Strategy calldata strategy,
        externalEuint64[] calldata amounts,
        bytes calldata proof
    ) external nonReentrant returns (uint256 runId) {
        Flow storage flow = _flows[flowId];
        if (flow.owner == address(0)) revert FlowNotFound();
        if (keccak256(abi.encode(strategy)) != flow.strategyHash) revert WrongStrategy();
        if (msg.sender != flow.owner && msg.sender != strategy.agent) revert NotAllowed();
        _requireRunnable(flow, strategy);
        _requireSafe(strategy.steps);

        flow.approved = false;
        flow.lastRunAt = uint48(block.timestamp);
        runId = ++flow.runCount;
        address accountant = strategy.accountant;
        if (runId == 1 && accountant != address(0)) FHE.allow(flow.strategyKey, accountant);

        Run storage record = _runs[flowId][runId];
        record.startedAt = uint48(block.timestamp);
        record.blockNumber = uint64(block.number);
        record.byAgent = msg.sender != flow.owner;

        payer = flow.owner;
        uint256 used;
        for (uint256 i = 0; i < strategy.steps.length; ++i) {
            Step calldata step = strategy.steps[i];
            euint64 limit = flow.limits[i];
            euint64 amount = limit;
            if (step.rule == Rule.Capped) {
                if (used == amounts.length) revert WrongAmountCount();
                amount = FHE.fromExternal(amounts[used++], proof);
            }
            _share(flow, accountant, amount);
            _share(flow, accountant, _settle(flow, record, step, limit, amount));
        }
        if (used != amounts.length) revert WrongAmountCount();
        delete payer;

        emit FlowRun(flowId, runId, record.byAgent);
    }

    function revoke(uint256 flowId) external onlyOwner(flowId) {
        Flow storage flow = _flows[flowId];
        flow.revoked = true;
        flow.approved = false;
        emit FlowRevoked(flowId);
    }

    function withdraw(uint256 flowId) external nonReentrant onlyOwner(flowId) {
        Flow storage flow = _flows[flowId];
        euint64 amount = flow.pot;
        FHE.allowTransient(amount, address(token));
        euint64 sent = token.confidentialTransfer(flow.owner, amount);
        _setPot(flow, FHE.sub(amount, sent));
        emit PotWithdrawn(flowId);
    }

    function getFlow(uint256 flowId) external view returns (Flow memory) {
        return _flows[flowId];
    }

    function getRun(uint256 flowId, uint256 runId) external view returns (Run memory) {
        return _runs[flowId][runId];
    }

    function flowsOwnedBy(address owner) external view returns (uint256[] memory) {
        return _ownedBy[owner];
    }

    function canOpenStrategy(uint256 flowId, address account) external view returns (bool) {
        Flow storage flow = _flows[flowId];
        return flow.owner != address(0) && FHE.isAllowed(flow.strategyKey, account);
    }

    function _settle(
        Flow storage flow,
        Run storage record,
        Step calldata step,
        euint64 limit,
        euint64 amount
    ) private returns (euint64 paid) {
        ebool allowed = FHE.le(amount, flow.pot);
        if (step.rule == Rule.Capped) allowed = FHE.and(allowed, FHE.le(amount, limit));
        euint64 payment = FHE.select(allowed, amount, FHE.asEuint64(0));
        FHE.allowTransient(payment, address(token));

        uint256 batchId;
        if (step.action == Action.Pay) {
            paid = token.confidentialTransfer(step.target, payment);
        } else {
            batchId = IBatchRoute(step.target).currentBatchId();
            paid = token.confidentialTransferAndCall(step.target, payment, "");
        }

        _setPot(flow, FHE.sub(flow.pot, paid));
        record.requested.push(amount);
        record.paid.push(paid);
        record.batches.push(batchId);
    }

    function _setPot(Flow storage flow, euint64 pot) private {
        FHE.allowThis(pot);
        FHE.allow(pot, flow.owner);
        flow.pot = pot;
    }

    function _share(Flow storage flow, address accountant, euint64 amount) private {
        FHE.allowThis(amount);
        FHE.allow(amount, flow.owner);
        if (accountant != address(0)) FHE.allow(amount, accountant);
    }

    function _requireRunnable(Flow storage flow, Strategy calldata strategy) private view {
        if (flow.revoked) revert Revoked();
        if (block.timestamp >= strategy.expiresAt) revert Expired();
        uint256 availableAt = flow.runCount == 0 ? 0 : uint256(flow.lastRunAt) + strategy.interval;
        if (block.timestamp < availableAt) revert TooEarly(availableAt);
        if (!flow.approved) revert NeedsApproval();
    }

    function _requireSafe(Step[] calldata steps) private view {
        if (steps.length == 0 || steps.length > MAX_STEPS) revert InvalidFlow();
        uint256 routes;
        for (uint256 i = 0; i < steps.length; ++i) {
            address target = steps[i].target;
            if (target == address(0) || target == address(this) || target == address(token)) revert InvalidFlow();
            if (steps[i].action == Action.Route) ++routes;
        }
        if (routes > MAX_ROUTES || steps.length + routes > MAX_WEIGHT) revert InvalidFlow();
    }
}
