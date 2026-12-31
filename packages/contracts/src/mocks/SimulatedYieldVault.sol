// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {IERC20} from "@openzeppelin/contracts/interfaces/IERC20.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC4626} from "@openzeppelin/contracts/token/ERC20/extensions/ERC4626.sol";
import {IMintable} from "../interfaces/IMintable.sol";

contract SimulatedYieldVault is ERC4626 {
    uint256 public constant YEARLY_YIELD_BPS = 400;

    uint256 public lastAccrual = block.timestamp;

    constructor(IERC20 asset_) ERC20("HushPot Test Vault", "hpUSDC") ERC4626(asset_) {}

    function accrue() public {
        uint256 earned = (totalAssets() * YEARLY_YIELD_BPS * (block.timestamp - lastAccrual)) / (10_000 * 365 days);
        if (earned == 0) return;
        lastAccrual = block.timestamp;
        IMintable(asset()).mint(address(this), earned);
    }

    function _deposit(address caller, address receiver, uint256 assets, uint256 shares) internal override {
        super._deposit(caller, receiver, assets, shares);
        if (totalSupply() == shares) lastAccrual = block.timestamp;
    }
}
