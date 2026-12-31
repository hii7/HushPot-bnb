// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {IERC7984ERC20Wrapper} from "@openzeppelin/confidential-contracts/interfaces/IERC7984ERC20Wrapper.sol";
import {IERC20} from "@openzeppelin/contracts/interfaces/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IPayerSource} from "../interfaces/IPayerSource.sol";
import {ISwapRouter} from "../interfaces/ISwapRouter.sol";
import {FlowBatcher} from "./FlowBatcher.sol";

contract SwapBatcher is FlowBatcher {
    ISwapRouter public immutable router;

    constructor(
        IPayerSource flows_,
        IERC7984ERC20Wrapper fromToken_,
        IERC7984ERC20Wrapper toToken_,
        ISwapRouter router_
    ) FlowBatcher(flows_, fromToken_, toToken_) {
        router = router_;
    }

    function routeDescription() public pure override returns (string memory) {
        return "PancakeSwap V2 test pool";
    }

    function _executeRoute(uint256, uint256 amount) internal override returns (ExecuteOutcome) {
        address[] memory path = new address[](2);
        path[0] = fromToken().underlying();
        path[1] = toToken().underlying();
        uint256 input = amount * fromToken().rate();
        SafeERC20.forceApprove(IERC20(path[0]), address(router), input);
        try router.swapExactTokensForTokens(input, toToken().rate(), path, address(this), block.timestamp) {
            return ExecuteOutcome.Complete;
        } catch {
            SafeERC20.forceApprove(IERC20(path[0]), address(router), 0);
            return ExecuteOutcome.Cancel;
        }
    }
}
