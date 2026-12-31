import {
  bytesToHex,
  concat,
  decodeAbiParameters,
  encodeAbiParameters,
  getAbiItem,
  hexToBytes,
  keccak256,
  pad,
  size,
  toHex,
  type AbiParameterToPrimitiveType,
  type Hex,
} from "viem";
import { MAX_STEPS } from "@hushpot/domain";
import { hushPotAbi } from "./abi/hush-pot";

const PARAMETER = [getAbiItem({ abi: hushPotAbi, name: "run" }).inputs[1]] as const;
const KEY_BYTES = 32;
const NONCE_BYTES = 12;
const NO_ACCOUNT = "0x0000000000000000000000000000000000000000";

export type Strategy = AbiParameterToPrimitiveType<(typeof PARAMETER)[0]>;

function encode(strategy: Strategy): Hex {
  return encodeAbiParameters(PARAMETER, [strategy]);
}

const LONGEST = size(
  encode({
    agent: NO_ACCOUNT,
    accountant: NO_ACCOUNT,
    expiresAt: 0,
    interval: 0,
    steps: Array.from({ length: MAX_STEPS }, () => ({ action: 0, rule: 0, target: NO_ACCOUNT }) as const),
    salt: pad("0x"),
  }),
);

function randomBytes(length: number): Uint8Array<ArrayBuffer> {
  return crypto.getRandomValues(new Uint8Array(length));
}

function readKey(key: string): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", Uint8Array.from(hexToBytes(key as Hex)), "AES-GCM", false, ["encrypt", "decrypt"]);
}

export function createStrategyKey(): Hex {
  return bytesToHex(randomBytes(KEY_BYTES));
}

export function readStrategyKey(value: bigint): Hex {
  return toHex(value, { size: KEY_BYTES });
}

export function saltFrom(key: string): Hex {
  return keccak256(key as Hex);
}

export function hashStrategy(strategy: Strategy): Hex {
  return keccak256(encode(strategy));
}

export async function sealStrategy(strategy: Strategy, key: string): Promise<Hex> {
  const iv = randomBytes(NONCE_BYTES);
  const plain = Uint8Array.from(hexToBytes(pad(encode(strategy), { dir: "right", size: LONGEST })));
  const sealed = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await readKey(key), plain);
  return concat([bytesToHex(iv), bytesToHex(new Uint8Array(sealed))]);
}

export async function openStrategy(sealed: Hex, expectedHash: Hex, key: string): Promise<Strategy | null> {
  try {
    const bytes = Uint8Array.from(hexToBytes(sealed));
    const iv = bytes.slice(0, NONCE_BYTES);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await readKey(key), bytes.slice(NONCE_BYTES));
    const [strategy] = decodeAbiParameters(PARAMETER, new Uint8Array(plain));
    return hashStrategy(strategy) === expectedHash ? strategy : null;
  } catch {
    return null;
  }
}
