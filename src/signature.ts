import { createVerify } from "node:crypto"
import { DodeSoftSignatureError } from "./errors.js"

/**
 * Verifies the X-Signature header from a DodeSoft callback or webhook.
 *
 * Uses RSA PKCS#1 v1.5 over SHA-256, matching DodeSoft's signing scheme.
 *
 * @param rawBody  - The exact unmodified request body bytes.
 * @param signature - The value of the X-Signature header (base64-encoded).
 * @param publicKeyPem - PEM-encoded RSA public key from GET /public_key/ or Webhook.public_key.
 * @returns true if valid, false if the signature does not match.
 * @throws {DodeSoftSignatureError} on malformed inputs.
 */
export function verifySignature(
  rawBody: Buffer | Uint8Array,
  signature: string,
  publicKeyPem: string,
): boolean {
  if (!rawBody.length || !signature || !publicKeyPem) {
    throw new DodeSoftSignatureError(
      "rawBody, signature, and publicKeyPem are all required",
    )
  }
  try {
    const verify = createVerify("RSA-SHA256")
    verify.update(rawBody)
    return verify.verify(publicKeyPem, signature, "base64")
  } catch (err) {
    if (err instanceof DodeSoftSignatureError) throw err
    throw new DodeSoftSignatureError(
      `Signature verification error: ${(err as Error).message}`,
    )
  }
}

/** Like verifySignature but throws DodeSoftSignatureError when the signature is invalid. */
export function verifySignatureOrThrow(
  rawBody: Buffer | Uint8Array,
  signature: string,
  publicKeyPem: string,
): void {
  if (!verifySignature(rawBody, signature, publicKeyPem)) {
    throw new DodeSoftSignatureError("Signature verification failed")
  }
}
