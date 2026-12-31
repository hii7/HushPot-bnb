// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {euint64} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaBscConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {BatcherConfidential} from "@openzeppelin/confidential-contracts/finance/BatcherConfidential.sol";
import {IERC7984ERC20Wrapper} from "@openzeppelin/confidential-contracts/interfaces/IERC7984ERC20Wrapper.sol";
import {IPayerSource} from "../interfaces/IPayerSource.sol";

abstract contract FlowBatcher is ZamaBscConfig, BatcherConfidential {
    IPayerSource public immutable flows;
    mapping(uint256 batchId => mapping(address account => bool)) public closed;

    constructor(
        IPayerSource flows_,
        IERC7984ERC20Wrapper fromToken_,
        IERC7984ERC20Wrapper toToken_
    ) BatcherConfidential(fromToken_, toToken_) {
        flows = flows_;
    }

    function _join(address account, euint64 amount) internal override returns (euint64) {
        return super._join(account == address(flows) ? flows.payer() : account, amount);
    }

    function _claim(uint256 batchId, address account) internal override returns (euint64) {
        closed[batchId][account] = true;
        return super._claim(batchId, account);
    }

    function _quit(uint256 batchId, address account) internal override returns (euint64) {
        closed[batchId][account] = batchId != currentBatchId();
        return super._quit(batchId, account);
    }
}
