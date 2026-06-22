export interface ClientDetails {
  email: string
  phone?: string
  full_name?: string
  personal_code?: string
  street_address?: string
  country?: string
  city?: string
  zip_code?: string
  state?: string
  legal_name?: string
  brand_name?: string
}

export interface Product {
  name: string
  price: number
  quantity?: string
  discount?: number
  tax_percent?: string
  category?: string
}

export interface PaymentDetails {
  amount: number
  currency: string
  is_outgoing?: boolean
  payment_type?: string
  net_amount?: number
  fee_amount?: number
  paid_on?: number
}

export interface StatusEntry {
  status: string
  timestamp: number
}

export interface TransactionAttemptError {
  code: string
  message?: string
}

export interface TransactionAttempt {
  created_on?: number
  error?: TransactionAttemptError
}

export interface TransactionData {
  payment_method?: string
  attempts?: TransactionAttempt[]
}

export interface RelatedObject {
  type: string
  id: string
}

export interface PublicKeyResponse {
  public_key: string
}

export interface PaymentMethodsResponse {
  available_payment_methods: string[]
}

export interface ClientRecord {
  type: string
  id: string
  created_on: number
  updated_on: number
  email: string
  phone?: string
  full_name?: string
  country?: string
  city?: string
}

export interface RecurringToken {
  id: string
  payment_method: string
  description: string
}

export type BillingTemplateClientStatus = "pending" | "inactive" | "active" | "subscription_paused"

export const BillingTemplateClientStatus = {
  Pending: "pending",
  Inactive: "inactive",
  Active: "active",
  SubscriptionPaused: "subscription_paused",
} as const satisfies Record<string, BillingTemplateClientStatus>
