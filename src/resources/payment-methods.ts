import type { HttpTransport } from "../core/http.js"
import type { PaymentMethodsResponse } from "../models/common.js"

export interface ListPaymentMethodsParams {
  brandId: string
  currency: string
  country?: string
  recurring?: boolean
  skipCapture?: boolean
  preauthorization?: boolean
  language?: string
}

export class PaymentMethodsResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  list(params: ListPaymentMethodsParams): Promise<PaymentMethodsResponse> {
    return this.#http.get<PaymentMethodsResponse>("/payment_methods/", {
      brand_id: params.brandId,
      currency: params.currency,
      country: params.country,
      recurring: params.recurring,
      skip_capture: params.skipCapture,
      preauthorization: params.preauthorization,
      language: params.language,
    })
  }
}
