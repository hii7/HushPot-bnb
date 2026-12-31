import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { generatePrivateKey, privateKeyToAccount, type PrivateKeyAccount } from "viem/accounts";

const PRIVATE_FILE = 0o600;
const PRIVATE_FOLDER = 0o700;
const SHARED_BITS = 0o077;

function folder(): string {
  return join(homedir(), ".hushpot");
}

function file(): string {
  return join(folder(), "agent-key");
}

export function createKey(): PrivateKeyAccount {
  mkdirSync(folder(), { recursive: true, mode: PRIVATE_FOLDER });
  chmodSync(folder(), PRIVATE_FOLDER);
  const key = generatePrivateKey();
  try {
    writeFileSync(file(), `${key}\n`, { mode: PRIVATE_FILE, flag: "wx" });
  } catch {
    throw new Error(`An agent wallet already exists in ${file()}. Nothing was changed.`);
  }
  return privateKeyToAccount(key);
}

export function loadKey(): PrivateKeyAccount {
  let stored: string;
  try {
    if (process.platform !== "win32" && statSync(file()).mode & SHARED_BITS) {
      throw new Error(`Other users can read ${file()}. Run: chmod 600 ${file()}`);
    }
    stored = readFileSync(file(), "utf8").trim();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    throw new Error("There is no agent wallet yet. Create one with: hushpot-signer create");
  }
  try {
    return privateKeyToAccount(stored as `0x${string}`);
  } catch {
    throw new Error(`${file()} does not hold a valid key.`);
  }
}
