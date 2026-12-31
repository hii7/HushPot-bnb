// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, ebool, euint64, externalEuint256, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaBscConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {HushPot} from "../src/HushPot.sol";

contract PotThief is ZamaBscConfig {
    HushPot private immutable _pot;
    uint256 private _flowId;
    bool public blocked;

    constructor(HushPot pot_) {
        _pot = pot_;
    }

    function create(
        bytes32 strategyHash,
        externalEuint256 key,
        externalEuint64[5] calldata limits,
        bytes calldata proof
    ) external returns (uint256) {
        _flowId = _pot.createFlow(strategyHash, "", key, limits, proof);
        _pot.approveNext(_flowId);
        return _flowId;
    }

    function run(HushPot.Strategy calldata strategy, externalEuint64[] calldata amounts, bytes calldata proof) external {
        _pot.run(_flowId, strategy, amounts, proof);
    }

    function currentBatchId() external pure returns (uint256) {
        return 1;
    }

    function onConfidentialTransferReceived(address, address, euint64, bytes calldata) external returns (ebool accepted) {
        try _pot.withdraw(_flowId) {} catch {
            blocked = true;
        }
        accepted = FHE.asEbool(true);
        FHE.allowTransient(accepted, msg.sender);
    }
}
