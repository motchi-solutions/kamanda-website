import "server-only";
import { createHash } from "node:crypto";

// UUID v8 (the custom-data version) built from SHA-256. Stable inputs retain
// retry protection. It was a SHA-1 UUID v5; SHA-256 keeps SHA-1 out of the code.
export function emailIdempotencyKey(value: string): string {
  const namespace = Buffer.from("6ba7b8109dad11d180b400c04fd430c8", "hex");
  const bytes = createHash("sha256").update(namespace).update(`kamandagroup.com/contact/${value}`).digest().subarray(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x80;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
