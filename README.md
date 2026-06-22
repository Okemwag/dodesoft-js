# dodesoft-js

The official TypeScript / Node.js SDK for the [DodeSoft](https://dodesoft.com) payment gateway.

[![npm](https://img.shields.io/npm/v/dodesoft-js)](https://www.npmjs.com/package/dodesoft-js)
[![Node.js](https://img.shields.io/badge/node-22%2B-green)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/typescript-5.8%2B-blue)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

> **Server-side only.** This SDK uses your secret API key and must only run in trusted server environments (Node.js, Deno, Bun, edge runtimes). Never bundle it into browser code.

## Requirements

- Node.js 22 or later
- TypeScript 5.8 or later (if using TypeScript)

## Installation

```bash
npm install dodesoft-js
# or
yarn add dodesoft-js
# or
pnpm add dodesoft-js
```

## Quick start

```typescript
import { DodeSoft } from "dodesoft-js"

const client = new DodeSoft({ apiKey: process.env.DODESOFT_API_KEY })

const purchase = await client.purchases.create({
  brand_id: "your-brand-id",
  purchase: {
    currency: "EUR",
    total: 1000,             // €10.00 — amounts are always in minor units
    products: [{ name: "T-shirt", price: 1000 }],
  },
  client: { email: "customer@example.com" },
  success_redirect: "https://yourstore.com/success",
  failure_redirect: "https://yourstore.com/failure",
})

console.log("Checkout URL:", purchase.checkout_url)
```

## Authentication

Pass your **secret key** via `apiKey` in the options object or the `DODESOFT_API_KEY` environment variable.

```typescript
// Explicit key
const client = new DodeSoft({ apiKey: "sk_live_..." })

// From environment (recommended for production)
const client = new DodeSoft()   // reads process.env.DODESOFT_API_KEY
```

## Configuration

```typescript
import { DodeSoft, type DodeSoftOptions } from "dodesoft-js"

const options: DodeSoftOptions = {
  apiKey:  process.env.DODESOFT_API_KEY,
  baseUrl: "https://gate.dodesoft.com/api/v1",  // default
}

const client = new DodeSoft(options)
```

## Resources

### Purchases

```typescript
// Create a hosted-checkout purchase
const purchase = await client.purchases.create({ brand_id: "...", purchase: { ... } })

// Retrieve
const purchase = await client.purchases.get("purchase-id")

// Cancel
const purchase = await client.purchases.cancel("purchase-id")

// Capture a pre-authorised amount (partial or full)
const purchase = await client.purchases.capture("purchase-id", { amount: 500 })

// Release a pre-authorisation
const purchase = await client.purchases.release("purchase-id")

// Charge via recurring token
const purchase = await client.purchases.charge("purchase-id", { recurring_token: "token-id" })

// Refund (full or partial — omit amount for full refund)
const payment = await client.purchases.refund("purchase-id", { amount: 500 })

// Delete recurring token
const purchase = await client.purchases.deleteRecurringToken("purchase-id")

// Mark as paid (admin use only)
const purchase = await client.purchases.markAsPaid("purchase-id", { paid_on: Date.now() / 1000 | 0 })

// Resend invoice email
const purchase = await client.purchases.resendInvoice("purchase-id")
```

#### Purchase status

```typescript
import { PurchaseStatus } from "dodesoft-js"

// PurchaseStatus is both a union type and a const object
const finalStatuses: PurchaseStatus[] = [
  PurchaseStatus.Paid,
  PurchaseStatus.Cancelled,
  PurchaseStatus.Expired,
  PurchaseStatus.Refunded,
  PurchaseStatus.Released,
]

if (finalStatuses.includes(purchase.status)) { ... }
```

### Payment Methods

```typescript
const methods = await client.paymentMethods.list({
  brandId:  "your-brand-id",
  currency: "EUR",
  country:  "DE",
})
```

### Payouts

```typescript
// Available payout methods
const methods = await client.payouts.listMethods("your-brand-id", "EUR")

// Create a payout
const payout = await client.payouts.create({
  brand_id: "your-brand-id",
  payment:  { amount: 5000, currency: "EUR" },
  client:   { email: "recipient@example.com" },
})

// Retrieve
const payout = await client.payouts.get("payout-id")
```

### Clients

```typescript
// Create a stored client profile
const record = await client.clients.create({
  email:     "customer@example.com",
  full_name: "Jane Doe",
  country:   "DE",
})

// CRUD
const records = await client.clients.list()
const record  = await client.clients.get("client-id")
const record  = await client.clients.update("client-id", details)
const record  = await client.clients.patch("client-id", details)
await client.clients.delete("client-id")

// Recurring tokens
const tokens = await client.clients.listRecurringTokens("client-id")
const token  = await client.clients.getRecurringToken("client-id", "token-id")
await client.clients.deleteRecurringToken("client-id", "token-id")
```

### Webhooks

```typescript
import { WebhookEvent } from "dodesoft-js"

// Create
const webhook = await client.webhooks.create({
  title:    "Order events",
  callback: "https://yoursite.com/webhooks/dodesoft",
  events:   [WebhookEvent.PurchasePaid, WebhookEvent.PaymentRefunded],
})

// CRUD
const webhooks = await client.webhooks.list()
const webhook  = await client.webhooks.get("webhook-id")
const webhook  = await client.webhooks.update("webhook-id", req)
const webhook  = await client.webhooks.patch("webhook-id", patchReq)
await client.webhooks.delete("webhook-id")

// Delivery history
const deliveries = await client.webhooks.deliveries("webhook-id", "purchase")
```

### Billing

```typescript
// Send one-off invoices
const result = await client.billing.createInvoices({ ... })

// Templates
const template  = await client.billing.createTemplate({ ... })
const templates = await client.billing.listTemplates()
const template  = await client.billing.getTemplate("template-id")
const template  = await client.billing.updateTemplate("template-id", { ... })
await client.billing.deleteTemplate("template-id")

// Send invoice from template
const result = await client.billing.sendInvoice("template-id", { ... })

// Subscribers
const result = await client.billing.addSubscriber("template-id", { client_id: "...", is_subscription: true })
const subs   = await client.billing.listSubscribers("template-id")
const sub    = await client.billing.getSubscriber("template-id", "client-id")
const sub    = await client.billing.updateSubscriber("template-id", "client-id", { status: "active" })
```

### Account

```typescript
// Flat account balance
const balance = await client.account.balance()

// Per-currency balance totals, optionally filtered from a Unix timestamp
const balance = await client.account.balanceByCurrency(1700000000)
const balance = await client.account.balanceByCurrency()   // all time

// Turnover
const turnover = await client.account.turnover()

// Company statements
const stmt  = await client.account.createStatement({ ... })
const stmts = await client.account.listStatements()
const stmt  = await client.account.getStatement("statement-id")
const stmt  = await client.account.cancelStatement("statement-id")
```

## Webhook verification

DodeSoft signs every webhook delivery with an RSA PKCS#1 v1.5 / SHA-256 signature in the `X-Signature` header.

```typescript
import { verifySignature, verifySignatureOrThrow, type WebhookPayload, WebhookEvent } from "dodesoft-js"

// In your server handler (Express, Fastify, Next.js API route, etc.)
app.post("/webhooks/dodesoft", async (req, res) => {
  const rawBody    = req.body as Buffer   // ensure body-parser is set to raw
  const signature  = req.headers["x-signature"] as string

  // Fetch the public key once and cache it
  const { public_key } = await client.webhooks.getPublicKey()

  let payload: WebhookPayload
  try {
    payload = client.webhooks.parseVerified(rawBody, signature, public_key)
  } catch {
    return res.status(401).send("invalid signature")
  }

  switch (payload.event) {
    case WebhookEvent.PurchasePaid:
      await fulfilOrder(payload.purchase_id)
      break
    case WebhookEvent.PaymentRefunded:
      await processRefund(payload.purchase_id)
      break
  }

  res.status(200).end()
})
```

Verify without parsing:

```typescript
import { verifySignature, verifySignatureOrThrow } from "dodesoft-js"

// Returns boolean
const ok = verifySignature(rawBody, xSignatureHeader, publicKeyPem)

// Throws DodeSoftSignatureError if invalid
verifySignatureOrThrow(rawBody, xSignatureHeader, publicKeyPem)
```

## Error handling

```typescript
import { DodeSoftApiError, DodeSoftNetworkError, DodeSoftSignatureError } from "dodesoft-js"

try {
  const purchase = await client.purchases.create(req)
} catch (err) {
  if (err instanceof DodeSoftApiError) {
    console.error(`API ${err.statusCode} — ${err.code}: ${err.message}`)
    console.error("Raw response:", err.raw)
  } else if (err instanceof DodeSoftNetworkError) {
    console.error("Network error:", err.message)
  } else {
    throw err
  }
}
```

| Class | When thrown |
|---|---|
| `DodeSoftApiError` | Non-2xx HTTP response from the API |
| `DodeSoftNetworkError` | Fetch failed before a response was received |
| `DodeSoftSignatureError` | Webhook signature verification failed |

## Money amounts

All monetary values are plain `number` integers in the **minor currency unit** (e.g. cents for EUR/USD). `1000` = €10.00. There are no floating-point amounts in the API.

## Module format

The package is **ESM-only** and ships pre-compiled to ES2024 with full TypeScript declarations. Import with `.js` extensions as required by Node.js ESM resolution:

```typescript
// Recommended: import from the package root
import { DodeSoft, PurchaseStatus, WebhookEvent } from "dodesoft-js"
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Type-check without emitting
npm run typecheck

# Lint
npm run lint
```

## License

MIT
