import type { ClientDetails, PaymentDetails, RelatedObject, StatusEntry, TransactionData } from "./common.js"

export type PurchaseStatus =
  | "created" | "sent" | "viewed" | "error" | "cancelled"
  | "overdue" | "expired" | "hold" | "released" | "pending_release"
  | "pending_capture" | "preauthorized" | "paid" | "pending_execute"
  | "pending_charge" | "chargeback" | "pending_refund" | "refunded"

export const PurchaseStatus = {
  Created: "created",
  Sent: "sent",
  Viewed: "viewed",
  Error: "error",
  Cancelled: "cancelled",
  Overdue: "overdue",
  Expired: "expired",
  Hold: "hold",
  Released: "released",
  PendingRelease: "pending_release",
  PendingCapture: "pending_capture",
  Preauthorized: "preauthorized",
  Paid: "paid",
  PendingExecute: "pending_execute",
  PendingCharge: "pending_charge",
  Chargeback: "chargeback",
  PendingRefund: "pending_refund",
  Refunded: "refunded",
} as const satisfies Record<string, PurchaseStatus>

export type RefundAvailability =
  | "all" | "full_only" | "partial_only" | "pis_all" | "pis_partial" | "none"

export interface PurchaseDetails {
  products: Array<{
    name: string
    price: number
    quantity?: string
    discount?: number
    tax_percent?: string
    category?: string
  }>
  currency?: string
  total?: number
  language?: string
  notes?: string
  metadata?: Record<string, unknown>
  single_attempt?: boolean
}

export interface Purchase {
  id: string
  type: string
  created_on: number
  updated_on: number
  client?: ClientDetails
  purchase?: PurchaseDetails
  payment?: PaymentDetails
  transaction_data?: TransactionData
  status: PurchaseStatus
  status_history?: StatusEntry[]
  brand_id: string
  client_id?: string
  billing_template_id?: string
  reference: string
  is_test: boolean
  is_recurring_token: boolean
  recurring_token?: string
  skip_capture: boolean
  force_recurring: boolean
  send_receipt: boolean
  marked_as_paid: boolean
  refund_availability?: RefundAvailability
  refundable_amount?: number
  checkout_url: string
  direct_post_url?: string
  invoice_url?: string
  success_redirect?: string
  failure_redirect?: string
  cancel_redirect?: string
  success_callback?: string
}

export interface Payment {
  id: string
  type: string
  created_on: number
  updated_on: number
  client?: ClientDetails
  payment?: PaymentDetails
  transaction_data?: TransactionData
  related_to?: RelatedObject
  reference: string
  is_test: boolean
  brand_id: string
}

// ─── Request types ────────────────────────────────────────────────────────────

export interface CreatePurchaseRequest {
  purchase: PurchaseDetails
  brand_id: string
  client?: ClientDetails
  client_id?: string
  reference?: string
  success_redirect?: string
  failure_redirect?: string
  cancel_redirect?: string
  success_callback?: string
  send_receipt?: boolean
  skip_capture?: boolean
  is_recurring_token?: boolean
  force_recurring?: boolean
  payment_method_whitelist?: string[]
}

export interface CaptureRequest {
  amount?: number
}

export interface ChargeRequest {
  recurring_token: string
}

export interface RefundRequest {
  amount?: number
  reference?: string
}

export interface MarkAsPaidRequest {
  paid_on: number
}
