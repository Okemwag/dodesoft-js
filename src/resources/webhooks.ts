import type { HttpTransport } from "../core/http.js"
import { DodeSoftSignatureError } from "../errors.js"
import type { PublicKeyResponse } from "../models/common.js"
import type {
  CreateWebhookRequest,
  PatchWebhookRequest,
  Webhook,
  WebhookDelivery,
  WebhookPayload,
} from "../models/webhook.js"
import { verifySignatureOrThrow } from "../signature.js"

export class WebhooksResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  create(request: CreateWebhookRequest): Promise<Webhook> {
    return this.#http.post<Webhook>("/webhooks/", request)
  }

  list(): Promise<Webhook[]> {
    return this.#http.get<Webhook[]>("/webhooks/")
  }

  get(id: string): Promise<Webhook> {
    return this.#http.get<Webhook>(`/webhooks/${id}/`)
  }

  update(id: string, request: CreateWebhookRequest): Promise<Webhook> {
    return this.#http.put<Webhook>(`/webhooks/${id}/`, request)
  }

  patch(id: string, request: PatchWebhookRequest): Promise<Webhook> {
    return this.#http.patch<Webhook>(`/webhooks/${id}/`, request)
  }

  delete(id: string): Promise<void> {
    return this.#http.delete(`/webhooks/${id}/`)
  }

  deliveries(id: string, sourceType: string): Promise<WebhookDelivery[]> {
    return this.#http.get<WebhookDelivery[]>("/webhooks/deliveries/", {
      id,
      source_type: sourceType,
    })
  }

  getPublicKey(): Promise<PublicKeyResponse> {
    return this.#http.get<PublicKeyResponse>("/public_key/")
  }

  /**
   * Verifies X-Signature and returns a parsed WebhookPayload.
   * Throws DodeSoftSignatureError if verification fails.
   */
  parseVerified(
    rawBody: Buffer | Uint8Array,
    signature: string,
    publicKeyPem: string,
  ): WebhookPayload {
    verifySignatureOrThrow(rawBody, signature, publicKeyPem)
    try {
      return JSON.parse(
        Buffer.isBuffer(rawBody) ? rawBody.toString("utf8") : new TextDecoder().decode(rawBody),
      ) as WebhookPayload
    } catch {
      throw new DodeSoftSignatureError("Failed to parse webhook payload as JSON")
    }
  }
}
