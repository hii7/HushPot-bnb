// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

interface IPayerSource {
    function payer() external view returns (address);
}
