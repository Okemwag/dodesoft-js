import type { ClientDetails, PaymentDetails, TransactionData } from "./common.js"

export type PayoutStatus = "initialized" | "pending" | "error" | "success"

export interface Payout {
  id: string
  type: string
  created_on: number
  updated_on: number
  payment?: PaymentDetails
  client?: ClientDetails
  transaction_data?: TransactionData
  status: PayoutStatus
  status_history?: Array<{ status: PayoutStatus; timestamp: number }>
  brand_id: string
  reference: string
  is_test: boolean
  execution_url?: string
}

export interface CreatePayoutRequest {
  payment: PaymentDetails
  client: ClientDetails
  brand_id: string
  reference?: string
  payout_method_whitelist?: string[]
}
