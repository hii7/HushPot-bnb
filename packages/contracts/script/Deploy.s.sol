// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";
import {IERC7984ERC20Wrapper} from "@openzeppelin/confidential-contracts/interfaces/IERC7984ERC20Wrapper.sol";
import {IERC20} from "@openzeppelin/contracts/interfaces/IERC20.sol";
import {Script, console} from "forge-std/Script.sol";
import {HushPot} from "../src/HushPot.sol";
import {ISwapRouter} from "../src/interfaces/ISwapRouter.sol";
import {SimulatedYieldVault} from "../src/mocks/SimulatedYieldVault.sol";
import {ConfidentialWrapper} from "../src/routes/ConfidentialWrapper.sol";
import {EarnBatcher} from "../src/routes/EarnBatcher.sol";
import {SwapBatcher} from "../src/routes/SwapBatcher.sol";

contract Deploy is Script {
    IERC20 internal constant USDC = IERC20(0xF468c93b4F9c5Fc72698d0674B7C5c61ceD124DC);
    IERC7984ERC20Wrapper internal constant CUSDC = IERC7984ERC20Wrapper(0xbD875FBC6048461f703691793049Da082CeF9e78);
    IERC20 internal constant WBNB = IERC20(0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd);
    ISwapRouter internal constant ROUTER = ISwapRouter(0xD99D1c33F9fC3444f8101754aBC46c52416550D1);

    function run() external {
        require(block.chainid == 97, "BSC testnet only");
        vm.startBroadcast();
        HushPot hushPot = new HushPot(IERC7984(address(CUSDC)));
        ConfidentialWrapper cBnb = new ConfidentialWrapper(WBNB, "Confidential BNB (HushPot test)", "cBNB");
        SwapBatcher swap = new SwapBatcher(hushPot, CUSDC, cBnb, ROUTER);
        SimulatedYieldVault vault = new SimulatedYieldVault(USDC);
        ConfidentialWrapper cShare = new ConfidentialWrapper(vault, "Confidential Vault Share (HushPot test)", "chpUSDC");
        EarnBatcher earn = new EarnBatcher(hushPot, CUSDC, cShare);
        vm.stopBroadcast();

        console.log("hushPot", address(hushPot));
        console.log("cBnb", address(cBnb));
        console.log("swap", address(swap));
        console.log("vault", address(vault));
        console.log("cShare", address(cShare));
        console.log("earn", address(earn));
    }
}
