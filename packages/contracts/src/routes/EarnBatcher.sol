// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {IERC7984ERC20Wrapper} from "@openzeppelin/confidential-contracts/interfaces/IERC7984ERC20Wrapper.sol";
import {IERC20} from "@openzeppelin/contracts/interfaces/IERC20.sol";
import {IERC4626} from "@openzeppelin/contracts/interfaces/IERC4626.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IPayerSource} from "../interfaces/IPayerSource.sol";
import {FlowBatcher} from "./FlowBatcher.sol";

contract EarnBatcher is FlowBatcher {
    constructor(
        IPayerSource flows_,
        IERC7984ERC20Wrapper fromToken_,
        IERC7984ERC20Wrapper toToken_
    ) FlowBatcher(flows_, fromToken_, toToken_) {}

    function routeDescription() public pure override returns (string memory) {
        return "Test vault with simulated yield";
    }

    function _executeRoute(uint256, uint256 amount) internal override returns (ExecuteOutcome) {
        IERC4626 vault = IERC4626(toToken().underlying());
        uint256 input = amount * fromToken().rate();
        SafeERC20.forceApprove(IERC20(fromToken().underlying()), address(vault), input);
        vault.deposit(input, address(this));
        return ExecuteOutcome.Complete;
    }
}
