import type { HttpTransport } from "../core/http.js"
import type { ClientDetails, ClientRecord, RecurringToken } from "../models/common.js"

export class ClientsResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  create(details: ClientDetails): Promise<ClientRecord> {
    return this.#http.post<ClientRecord>("/clients/", details)
  }

  list(): Promise<ClientRecord[]> {
    return this.#http.get<ClientRecord[]>("/clients/")
  }

  get(id: string): Promise<ClientRecord> {
    return this.#http.get<ClientRecord>(`/clients/${id}/`)
  }

  update(id: string, details: ClientDetails): Promise<ClientRecord> {
    return this.#http.put<ClientRecord>(`/clients/${id}/`, details)
  }

  patch(id: string, details: Partial<ClientDetails>): Promise<ClientRecord> {
    return this.#http.patch<ClientRecord>(`/clients/${id}/`, details)
  }

  delete(id: string): Promise<void> {
    return this.#http.delete(`/clients/${id}/`)
  }

  listRecurringTokens(clientId: string): Promise<RecurringToken[]> {
    return this.#http.get<RecurringToken[]>(`/clients/${clientId}/recurring_tokens/`)
  }

  getRecurringToken(clientId: string, tokenId: string): Promise<RecurringToken> {
    return this.#http.get<RecurringToken>(`/clients/${clientId}/recurring_tokens/${tokenId}/`)
  }

  deleteRecurringToken(clientId: string, tokenId: string): Promise<void> {
    return this.#http.delete(`/clients/${clientId}/recurring_tokens/${tokenId}/`)
  }
}
