import type { HttpTransport } from "../core/http.js"
import type { PaymentMethodsResponse } from "../models/common.js"
import type { CreatePayoutRequest, Payout } from "../models/payout.js"

export class PayoutsResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  listMethods(brandId: string, currency: string, language?: string): Promise<PaymentMethodsResponse> {
    return this.#http.get<PaymentMethodsResponse>("/payout_methods/", {
      brand_id: brandId,
      currency,
      language,
    })
  }

  create(request: CreatePayoutRequest): Promise<Payout> {
    return this.#http.post<Payout>("/payouts/", request)
  }

  get(id: string): Promise<Payout> {
    return this.#http.get<Payout>(`/payouts/${id}/`)
  }
}
