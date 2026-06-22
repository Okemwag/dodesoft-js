import type { HttpTransport } from "../core/http.js"

export class AccountResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  /** Flat account balance from GET /balance/. */
  balance(): Promise<unknown> {
    return this.#http.get<unknown>("/balance/")
  }

  /** Per-currency balance totals from GET /account/json/balance/. */
  balanceByCurrency(since?: number): Promise<unknown> {
    return this.#http.get<unknown>("/account/json/balance/", since !== undefined ? { from: since } : undefined)
  }

  /** Company turnover data from GET /account/json/turnover/. */
  turnover(): Promise<unknown> {
    return this.#http.get<unknown>("/account/json/turnover/")
  }

  createStatement(req: Record<string, unknown>): Promise<unknown> {
    return this.#http.post<unknown>("/company_statements/", req)
  }

  listStatements(): Promise<unknown[]> {
    return this.#http.get<unknown[]>("/company_statements/")
  }

  getStatement(id: string): Promise<unknown> {
    return this.#http.get<unknown>(`/company_statements/${id}/`)
  }

  cancelStatement(id: string): Promise<unknown> {
    return this.#http.post<unknown>(`/company_statements/${id}/cancel/`)
  }
}
