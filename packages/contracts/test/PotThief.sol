// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, ebool, euint64, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaBscConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {HushPot} from "../src/HushPot.sol";

contract PotThief is ZamaBscConfig {
    HushPot private immutable _pot;
    uint256 private _flowId;
    bool public blocked;

    constructor(HushPot pot_) {
        _pot = pot_;
    }

    function create(address agent, HushPot.StepInput[] calldata steps, bytes calldata proof) external returns (uint256) {
        _flowId = _pot.createFlow(agent, address(0), uint48(block.timestamp + 1 days), 0, steps, proof);
        _pot.approveNext(_flowId);
        return _flowId;
    }

    function run(externalEuint64[] calldata amounts, bytes calldata proof) external {
        address[] memory targets = new address[](1);
        targets[0] = address(this);
        _pot.run(_flowId, targets, amounts, proof);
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
