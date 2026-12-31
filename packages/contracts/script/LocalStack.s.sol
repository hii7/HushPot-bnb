// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {TestFhevm} from "@fhevm/forge/TestFhevm.sol";
import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";
import {Script, console} from "forge-std/Script.sol";
import {HushPot} from "../src/HushPot.sol";
import {SimulatedYieldVault} from "../src/mocks/SimulatedYieldVault.sol";
import {TestUsdc} from "../src/mocks/TestUsdc.sol";
import {ConfidentialWrapper} from "../src/routes/ConfidentialWrapper.sol";
import {EarnBatcher} from "../src/routes/EarnBatcher.sol";
import {SwapBatcher} from "../src/routes/SwapBatcher.sol";
import {FixedPriceRouter, TestBnb} from "../test/Routes.t.sol";

contract InstallZamaStack is TestFhevm {
    function test_install() public {
        string memory url = vm.envOr("LOCAL_RPC_URL", string(""));
        if (bytes(url).length == 0) vm.skip(true);
        FhevmChain memory chain = getFhevmChain("anvil");
        chain.rpcUrl = url;
        fhevm.createSelectFork(chain);
    }
}

contract DeployLocalStack is Script {
    function run() external {
        require(block.chainid == 31337, "local node only");
        vm.startBroadcast();
        TestUsdc usdc = new TestUsdc();
        ConfidentialWrapper cUsdc = new ConfidentialWrapper(usdc, "Confidential USDC (Mock)", "cUSDCMock");
        HushPot hushPot = new HushPot(IERC7984(address(cUsdc)));
        ConfidentialWrapper cBnb = new ConfidentialWrapper(new TestBnb(), "Confidential BNB", "cBNB");
        SwapBatcher swap = new SwapBatcher(hushPot, cUsdc, cBnb, new FixedPriceRouter());
        ConfidentialWrapper cShare = new ConfidentialWrapper(new SimulatedYieldVault(usdc), "Confidential Vault Share", "chpUSDC");
        EarnBatcher earn = new EarnBatcher(hushPot, cUsdc, cShare);
        vm.stopBroadcast();

        string memory json = "deployment";
        vm.serializeUint(json, "chainId", block.chainid);
        vm.serializeString(json, "chainName", "Local test node");
        string[] memory urls = new string[](1);
        urls[0] = vm.envString("LOCAL_RPC_URL");
        vm.serializeString(json, "rpcUrls", urls);
        vm.serializeAddress(json, "usdc", address(usdc));
        vm.serializeAddress(json, "privateUsdc", address(cUsdc));
        vm.serializeAddress(json, "hushPot", address(hushPot));
        vm.serializeAddress(json, "swap", address(swap));
        vm.serializeAddress(json, "privateBnb", address(cBnb));
        vm.serializeAddress(json, "earn", address(earn));
        console.log("DEPLOYMENT", vm.serializeAddress(json, "privateShare", address(cShare)));
    }
}
