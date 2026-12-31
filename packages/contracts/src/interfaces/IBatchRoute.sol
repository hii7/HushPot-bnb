// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

interface IBatchRoute {
    function currentBatchId() external view returns (uint256);
}
