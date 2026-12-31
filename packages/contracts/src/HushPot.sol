// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, ebool, euint64, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaBscConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";
import {IERC7984Receiver} from "@openzeppelin/confidential-contracts/interfaces/IERC7984Receiver.sol";
import {ReentrancyGuardTransient} from "@openzeppelin/contracts/utils/ReentrancyGuardTransient.sol";
import {IBatchRoute} from "./interfaces/IBatchRoute.sol";
import {IPayerSource} from "./interfaces/IPayerSource.sol";

contract HushPot is ZamaBscConfig, ReentrancyGuardTransient, IERC7984Receiver, IPayerSource {
    enum Action {
        Pay,
        Route
    }

    enum Rule {
        Fixed,
        Capped
    }

    struct StepInput {
        Action action;
        Rule rule;
        address target;
        externalEuint64 limit;
    }

    struct Step {
        Action action;
        Rule rule;
        address target;
        euint64 limit;
    }

    struct Flow {
        address owner;
        address agent;
        address accountant;
        uint48 createdAt;
        uint48 expiresAt;
        uint48 lastRunAt;
        uint32 interval;
        uint32 runCount;
        bool approved;
        bool revoked;
        euint64 pot;
    }

    struct Run {
        uint48 startedAt;
        uint64 blockNumber;
        bool byAgent;
        euint64[] requested;
        euint64[] paid;
        uint256[] batches;
    }

    uint256 public constant MAX_STEPS = 5;
    uint256 public constant MAX_ROUTES = 2;
    uint256 public constant MAX_WEIGHT = 6;

    IERC7984 public immutable token;
    address public payer;
    uint256 public flowCount;

    mapping(uint256 flowId => Flow) private _flows;
    mapping(uint256 flowId => Step[]) private _steps;
    mapping(uint256 flowId => mapping(uint256 runId => Run)) private _runs;
    mapping(address owner => uint256[]) private _ownedBy;
    mapping(address agent => uint256[]) private _runnableBy;

    event FlowCreated(uint256 indexed flowId, address indexed owner, address indexed agent);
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
    error WrongRecipient(uint256 step);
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
        address agent,
        address accountant,
        uint48 expiresAt,
        uint32 interval,
        StepInput[] calldata steps,
        bytes calldata proof
    ) external returns (uint256 flowId) {
        if (agent == address(0) || expiresAt <= block.timestamp) revert InvalidFlow();
        if (steps.length == 0 || steps.length > MAX_STEPS) revert InvalidFlow();

        flowId = ++flowCount;
        Flow storage flow = _flows[flowId];
        flow.owner = msg.sender;
        flow.agent = agent;
        flow.accountant = accountant;
        flow.createdAt = uint48(block.timestamp);
        flow.expiresAt = expiresAt;
        flow.interval = interval;
        _setPot(flow, FHE.asEuint64(0));

        uint256 routes;
        for (uint256 i = 0; i < steps.length; ++i) {
            address target = steps[i].target;
            if (target == address(0) || target == address(this) || target == address(token)) revert InvalidFlow();
            if (steps[i].action == Action.Route && ++routes > MAX_ROUTES) revert InvalidFlow();
            euint64 limit = FHE.fromExternal(steps[i].limit, proof);
            FHE.allowThis(limit);
            FHE.allow(limit, msg.sender);
            if (steps[i].rule == Rule.Fixed && accountant != address(0)) FHE.allow(limit, accountant);
            _steps[flowId].push(Step(steps[i].action, steps[i].rule, target, limit));
        }

        if (steps.length + routes > MAX_WEIGHT) revert InvalidFlow();

        _ownedBy[msg.sender].push(flowId);
        _runnableBy[agent].push(flowId);
        emit FlowCreated(flowId, msg.sender, agent);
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
        _requireAlive(flow);
        flow.approved = true;
        emit RunApproved(flowId);
    }

    function run(
        uint256 flowId,
        address[] calldata targets,
        externalEuint64[] calldata amounts,
        bytes calldata proof
    ) external nonReentrant returns (uint256 runId) {
        Flow storage flow = _flows[flowId];
        if (flow.owner == address(0)) revert FlowNotFound();
        if (msg.sender != flow.owner && msg.sender != flow.agent) revert NotAllowed();
        _requireRunnable(flow);
        _requireTargets(flowId, targets);

        flow.approved = false;
        flow.lastRunAt = uint48(block.timestamp);
        runId = ++flow.runCount;

        Run storage record = _runs[flowId][runId];
        record.startedAt = uint48(block.timestamp);
        record.blockNumber = uint64(block.number);
        record.byAgent = msg.sender != flow.owner;

        payer = flow.owner;
        uint256 used;
        for (uint256 i = 0; i < targets.length; ++i) {
            Step storage step = _steps[flowId][i];
            euint64 amount = step.limit;
            if (step.rule == Rule.Capped) {
                if (used == amounts.length) revert WrongAmountCount();
                amount = FHE.fromExternal(amounts[used++], proof);
                _share(flow, amount);
            }
            _settle(flow, record, step, amount);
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

    function getSteps(uint256 flowId) external view returns (Step[] memory) {
        return _steps[flowId];
    }

    function getRun(uint256 flowId, uint256 runId) external view returns (Run memory) {
        return _runs[flowId][runId];
    }

    function flowsOwnedBy(address owner) external view returns (uint256[] memory) {
        return _ownedBy[owner];
    }

    function flowsRunnableBy(address agent) external view returns (uint256[] memory) {
        return _runnableBy[agent];
    }

    function _settle(Flow storage flow, Run storage record, Step storage step, euint64 amount) private {
        ebool allowed = FHE.le(amount, flow.pot);
        if (step.rule == Rule.Capped) allowed = FHE.and(allowed, FHE.le(amount, step.limit));
        euint64 payment = FHE.select(allowed, amount, FHE.asEuint64(0));
        FHE.allowTransient(payment, address(token));

        euint64 paid;
        uint256 batchId;
        if (step.action == Action.Pay) {
            paid = token.confidentialTransfer(step.target, payment);
        } else {
            batchId = IBatchRoute(step.target).currentBatchId();
            paid = token.confidentialTransferAndCall(step.target, payment, "");
        }

        _setPot(flow, FHE.sub(flow.pot, paid));
        _share(flow, paid);
        record.requested.push(amount);
        record.paid.push(paid);
        record.batches.push(batchId);
    }

    function _setPot(Flow storage flow, euint64 pot) private {
        FHE.allowThis(pot);
        FHE.allow(pot, flow.owner);
        flow.pot = pot;
    }

    function _share(Flow storage flow, euint64 amount) private {
        FHE.allowThis(amount);
        FHE.allow(amount, flow.owner);
        if (flow.accountant != address(0)) FHE.allow(amount, flow.accountant);
    }

    function _requireAlive(Flow storage flow) private view {
        if (flow.revoked) revert Revoked();
        if (block.timestamp >= flow.expiresAt) revert Expired();
    }

    function _requireRunnable(Flow storage flow) private view {
        _requireAlive(flow);
        uint256 availableAt = flow.runCount == 0 ? 0 : uint256(flow.lastRunAt) + flow.interval;
        if (block.timestamp < availableAt) revert TooEarly(availableAt);
        if (!flow.approved) revert NeedsApproval();
    }

    function _requireTargets(uint256 flowId, address[] calldata targets) private view {
        Step[] storage steps = _steps[flowId];
        if (targets.length != steps.length) revert WrongRecipient(targets.length);
        for (uint256 i = 0; i < targets.length; ++i) {
            if (targets[i] != steps[i].target) revert WrongRecipient(i);
        }
    }
}
