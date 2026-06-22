import type { HttpTransport } from "../core/http.js"
import type {
  CaptureRequest,
  ChargeRequest,
  CreatePurchaseRequest,
  MarkAsPaidRequest,
  Payment,
  Purchase,
  RefundRequest,
} from "../models/purchase.js"

export class PurchasesResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  create(request: CreatePurchaseRequest): Promise<Purchase> {
    return this.#http.post<Purchase>("/purchases/", request)
  }

  get(id: string): Promise<Purchase> {
    return this.#http.get<Purchase>(`/purchases/${id}/`)
  }

  cancel(id: string): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/cancel/`)
  }

  capture(id: string, request: CaptureRequest = {}): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/capture/`, request)
  }

  release(id: string): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/release/`)
  }

  charge(id: string, request: ChargeRequest): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/charge/`, request)
  }

  deleteRecurringToken(id: string): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/delete_recurring_token/`)
  }

  /**
   * Initiates a full or partial refund. Set `amount` in minor units for partial refunds.
   * Verify `purchase.refund_availability` and `purchase.refundable_amount` before calling.
   */
  refund(id: string, request: RefundRequest = {}): Promise<Payment> {
    return this.#http.post<Payment>(`/purchases/${id}/refund/`, request)
  }

  /**
   * Admin/operational use only — do not call from automated checkout flows.
   */
  markAsPaid(id: string, request: MarkAsPaidRequest): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/mark_as_paid/`, request)
  }

  resendInvoice(id: string): Promise<Purchase> {
    return this.#http.post<Purchase>(`/purchases/${id}/resend_invoice/`)
  }
}
