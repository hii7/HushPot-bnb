import { DEFAULT_CIRCUIT_MANIFEST, type ICircuitArtifacts } from "@0xbow/privacy-pools-v2-sdk";

const GATEWAYS = ["https://gateway.pinata.cloud/ipfs", "https://ipfs.io/ipfs"];

async function digest(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(hash, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function download(cid: string, sha256: string): Promise<Uint8Array> {
  for (const gateway of GATEWAYS) {
    const response = await fetch(`${gateway}/${cid}`).catch(() => null);
    if (!response?.ok) continue;
    const bytes = new Uint8Array(await response.arrayBuffer());
    if ((await digest(bytes)) === sha256) return bytes;
  }
  throw new Error(`Circuit file ${cid} is not available`);
}

export class CircuitLibrary implements ICircuitArtifacts {
  private readonly files = new Map<string, Promise<Uint8Array>>();

  getWasm(circuit: string): Promise<Uint8Array> {
    const { wasm, wasmSha256 } = this.entry(circuit);
    return this.file(wasm, wasmSha256);
  }

  getProvingKey(circuit: string): Promise<Uint8Array> {
    const { provingKey, provingKeySha256 } = this.entry(circuit);
    return this.file(provingKey, provingKeySha256);
  }

  getVerificationKey(circuit: string): Promise<Uint8Array> {
    const { verificationKey, verificationKeySha256 } = this.entry(circuit);
    return this.file(verificationKey, verificationKeySha256);
  }

  private entry(circuit: string) {
    const entry = DEFAULT_CIRCUIT_MANIFEST[circuit];
    if (!entry) throw new Error(`Unknown circuit ${circuit}`);
    return entry;
  }

  private file(cid: string, sha256: string | undefined): Promise<Uint8Array> {
    if (!sha256) return Promise.reject(new Error(`Circuit file ${cid} has no checksum`));
    const known = this.files.get(cid);
    if (known) return known;
    const pending = download(cid, sha256);
    this.files.set(cid, pending);
    pending.catch(() => this.files.delete(cid));
    return pending;
  }
}
