import crypto from "crypto";
import os from "os";

const DEFAULT_LENGTH = 24;
const BIG_LENGTH = 32;
const INITIAL_COUNT_MAX = 476782367;

function bufToBigInt(buf: Buffer): bigint {
  let value = 0n;
  for (const byte of buf) {
    value = (value << 8n) + BigInt(byte);
  }
  return value;
}

function hashToBase36(input: string): string {
  const digest = crypto.createHash("sha3-512").update(input).digest();
  
  return bufToBigInt(digest).toString(36).slice(1);
}

function randomBase36Entropy(bytesCount = 16): string {
  return bufToBigInt(crypto.randomBytes(bytesCount)).toString(36);
}

const fingerprint = hashToBase36(
  `${process.pid}:${os.hostname()}:${randomBase36Entropy(16)}`
).substring(0, BIG_LENGTH);

let counter = crypto.randomInt(0, INITIAL_COUNT_MAX);

/**
 * Gera um identificador único no formato CUID2 (24 caracteres alfanuméricos minúsculos,
 * iniciando por uma letra minúscula), seguro para uso em rotas HTTP.
 */
export function generateCuid2(length = DEFAULT_LENGTH): string {
  const firstLetter = String.fromCharCode(97 + crypto.randomInt(0, 26));
  const time = Date.now().toString(36);
  const count = (counter++).toString(36);
  const salt = randomBase36Entropy(16);
  const hash = hashToBase36(`${time}${salt}${count}${fingerprint}`);

  return `${firstLetter}${hash.substring(1, length)}`;
}

/**
 * Valida se uma string possui formato compatível com CUID2.
 */
export function isCuid2(id: unknown): id is string {
  return typeof id === "string" && /^[a-z][0-9a-z]{19,31}$/.test(id);
}
