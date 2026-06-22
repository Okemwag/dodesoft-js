export class DodeSoftError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "DodeSoftError"
  }
}

export class DodeSoftApiError extends DodeSoftError {
  readonly statusCode: number
  readonly code: string | null
  readonly raw: string

  constructor(opts: { statusCode: number; code: string | null; message: string; raw: string }) {
    const prefix = opts.code ? `[${opts.code}] ` : ""
    super(`DodeSoft API error ${opts.statusCode}: ${prefix}${opts.message}`)
    this.name = "DodeSoftApiError"
    this.statusCode = opts.statusCode
    this.code = opts.code
    this.raw = opts.raw
  }
}

export class DodeSoftNetworkError extends DodeSoftError {
  constructor(message: string, readonly cause?: unknown) {
    super(`Network error: ${message}`)
    this.name = "DodeSoftNetworkError"
  }
}

export class DodeSoftSignatureError extends DodeSoftError {
  constructor(message: string) {
    super(message)
    this.name = "DodeSoftSignatureError"
  }
}
