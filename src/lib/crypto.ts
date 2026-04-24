// AES-GCM encryption helpers using Web Crypto API
// Output format (base64): "AESGCM1::<saltB64>::<ivB64>::<cipherB64>"

const MAGIC = "AESGCM1";
const SALT_LEN = 16;
const IV_LEN = 12;
const ITERATIONS = 150_000;

const enc = new TextEncoder();
const dec = new TextDecoder();

function bufToB64(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64ToBuf(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const pwBytes = enc.encode(password);
  const pwBuf = new Uint8Array(new ArrayBuffer(pwBytes.length));
  pwBuf.set(pwBytes);
  const baseKey = await crypto.subtle.importKey(
    "raw",
    pwBuf,
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt as BufferSource, iterations: ITERATIONS, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export async function encryptText(plain: string, password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(SALT_LEN)));
  const iv = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(IV_LEN)));
  const key = await deriveKey(password, salt);
  const plainBytes = enc.encode(plain);
  const plainBuf = new Uint8Array(new ArrayBuffer(plainBytes.length));
  plainBuf.set(plainBytes);
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv as BufferSource },
    key,
    plainBuf
  );
  return `${MAGIC}::${bufToB64(salt)}::${bufToB64(iv)}::${bufToB64(cipher)}`;
}

export async function decryptText(payload: string, password: string): Promise<string> {
  if (!payload.startsWith(MAGIC + "::")) {
    throw new Error("Message is not AES-encrypted (or wrong format).");
  }
  const parts = payload.split("::");
  if (parts.length !== 4) throw new Error("Invalid encrypted payload.");
  const salt = b64ToBuf(parts[1]);
  const iv = b64ToBuf(parts[2]);
  const cipher = b64ToBuf(parts[3]);
  const key = await deriveKey(password, salt);
  try {
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: iv as BufferSource },
      key,
      cipher as BufferSource
    );
    return dec.decode(plain);
  } catch {
    throw new Error("Decryption failed — wrong password or corrupted data.");
  }
}

export function isEncryptedPayload(text: string): boolean {
  return text.startsWith(MAGIC + "::");
}
