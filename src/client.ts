import { HttpTransport } from "./core/http.js"
import { AccountResource } from "./resources/account.js"
import { BillingResource } from "./resources/billing.js"
import { ClientsResource } from "./resources/clients.js"
import { PaymentMethodsResource } from "./resources/payment-methods.js"
import { PayoutsResource } from "./resources/payouts.js"
import { PurchasesResource } from "./resources/purchases.js"
import { WebhooksResource } from "./resources/webhooks.js"

const DEFAULT_BASE_URL = "https://gate.dodesoft.com/api/v1"

export interface DodeSoftOptions {
  /** DodeSoft secret key. Defaults to DODESOFT_API_KEY env var. */
  apiKey?: string
  /** Override the base URL. Useful for test environments. */
  baseUrl?: string
}

/**
 * DodeSoft API client for Node.js.
 *
 * Usage:
 * ```ts
 * const client = new DodeSoft({ apiKey: process.env.DODESOFT_SECRET_KEY })
 * const purchase = await client.purchases.create({ ... })
 * ```
 *
 * Never use this client in a browser — it exposes your secret API key.
 */
export class DodeSoft {
  readonly purchases: PurchasesResource
  readonly paymentMethods: PaymentMethodsResource
  readonly payouts: PayoutsResource
  readonly webhooks: WebhooksResource
  readonly clients: ClientsResource
  readonly billing: BillingResource
  readonly account: AccountResource

  readonly #http: HttpTransport

  constructor(opts: DodeSoftOptions = {}) {
    const apiKey = opts.apiKey ?? process.env["DODESOFT_API_KEY"] ?? ""
    const baseUrl = opts.baseUrl ?? process.env["DODESOFT_BASE_URL"] ?? DEFAULT_BASE_URL

    this.#http = new HttpTransport(apiKey, baseUrl)

    this.purchases = new PurchasesResource(this.#http)
    this.paymentMethods = new PaymentMethodsResource(this.#http)
    this.payouts = new PayoutsResource(this.#http)
    this.webhooks = new WebhooksResource(this.#http)
    this.clients = new ClientsResource(this.#http)
    this.billing = new BillingResource(this.#http)
    this.account = new AccountResource(this.#http)
  }
}
