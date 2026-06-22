export type WebhookEvent =
  | "purchase.created" | "purchase.paid" | "purchase.payment_failure"
  | "purchase.refund_failure" | "purchase.capture_failure" | "purchase.release_failure"
  | "purchase.pending_execute" | "purchase.pending_charge" | "purchase.cancelled"
  | "purchase.hold" | "purchase.captured" | "purchase.pending_capture"
  | "purchase.released" | "purchase.pending_release" | "purchase.preauthorized"
  | "purchase.pending_recurring_token_delete" | "purchase.recurring_token_deleted"
  | "purchase.subscription_charge_failure" | "purchase.pending_refund"
  | "payment.refunded" | "billing_template_client.subscription_billing_cancelled"
  | "payout.pending" | "payout.failed" | "payout.success" | "payout.created"
  | "payment.charged_back" | "purchase.viewed" | "purchase.settled"
  | "payment.chargeback_reversed"

export const WebhookEvent = {
  PurchaseCreated: "purchase.created",
  PurchasePaid: "purchase.paid",
  PurchasePaymentFailure: "purchase.payment_failure",
  PurchaseCancelled: "purchase.cancelled",
  PurchaseHold: "purchase.hold",
  PurchaseCaptured: "purchase.captured",
  PurchaseReleased: "purchase.released",
  PurchasePreauthorized: "purchase.preauthorized",
  PurchaseRecurringTokenDeleted: "purchase.recurring_token_deleted",
  PurchasePendingRefund: "purchase.pending_refund",
  PaymentRefunded: "payment.refunded",
  PayoutPending: "payout.pending",
  PayoutFailed: "payout.failed",
  PayoutSuccess: "payout.success",
  PaymentChargedBack: "payment.charged_back",
} as const satisfies Record<string, WebhookEvent>

export interface Webhook {
  id: string
  type: string
  created_on: number
  updated_on: number
  title: string
  callback: string
  events?: string[]
  all_events: boolean
  public_key?: string
}

export interface WebhookDeliveryAttempt {
  attempted_on: string
  error_message?: string
}

export interface WebhookDelivery {
  created_on: string
  delivered_on?: string
  attempts: number
  delivery_attempts?: WebhookDeliveryAttempt[]
  url: string
  event: string
  payload?: unknown
}

export interface WebhookPayload {
  event_type: WebhookEvent
  [key: string]: unknown
}

export interface CreateWebhookRequest {
  title: string
  callback: string
  events?: string[]
  all_events?: boolean
}

export interface PatchWebhookRequest {
  title?: string
  callback?: string
  events?: string[]
  all_events?: boolean
}
