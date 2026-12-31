import { APP_IDENTIFIER, CryptoService, KeystoreManager } from "@0xbow/privacy-pools-v2-sdk";
import { keccak256, toBytes, toHex, zeroAddress, type LocalAccount } from "viem";

const PURPOSE =
  "This signature is used to deterministically derive application-specific secrets from your master seed. It is not a transaction and will not cost any gas.";

export async function derivePoolKeys(account: LocalAccount): Promise<KeystoreManager> {
  const addressHash = keccak256(toBytes(account.address));
  const signature = await account.signTypedData({
    domain: {
      name: "Standardized Secret Derivation",
      version: "1",
      verifyingContract: zeroAddress,
      salt: keccak256(toHex(APP_IDENTIFIER)),
    },
    types: {
      SecretDerivation: [
        { name: "purpose", type: "string" },
        { name: "addressHash", type: "bytes32" },
      ],
    },
    primaryType: "SecretDerivation",
    message: { purpose: PURPOSE, addressHash },
  });
  return KeystoreManager.fromSignature(
    { signature, signerAddress: account.address, addressHash, revocableKeyIndex: "0x0" },
    { cryptoService: new CryptoService() },
  );
}
