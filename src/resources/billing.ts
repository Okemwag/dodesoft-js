import type { HttpTransport } from "../core/http.js"

/**
 * Access to /billing/ and /billing_templates/ endpoints.
 *
 * The POST /billing/ request body is not documented in the OpenAPI schema.
 * Pass a plain object matching the DodeSoft billing payload.
 */
export class BillingResource {
  readonly #http: HttpTransport

  constructor(http: HttpTransport) {
    this.#http = http
  }

  createInvoices(req: Record<string, unknown>): Promise<unknown> {
    return this.#http.post<unknown>("/billing/", req)
  }

  createTemplate(req: Record<string, unknown>): Promise<unknown> {
    return this.#http.post<unknown>("/billing_templates/", req)
  }

  listTemplates(): Promise<unknown[]> {
    return this.#http.get<unknown[]>("/billing_templates/")
  }

  getTemplate(id: string): Promise<unknown> {
    return this.#http.get<unknown>(`/billing_templates/${id}/`)
  }

  updateTemplate(id: string, req: Record<string, unknown>): Promise<unknown> {
    return this.#http.put<unknown>(`/billing_templates/${id}/`, req)
  }

  deleteTemplate(id: string): Promise<void> {
    return this.#http.delete(`/billing_templates/${id}/`)
  }

  sendInvoice(templateId: string, req: Record<string, unknown>): Promise<unknown> {
    return this.#http.post<unknown>(`/billing_templates/${templateId}/send_invoice/`, req)
  }

  addSubscriber(templateId: string, req: Record<string, unknown>): Promise<unknown> {
    return this.#http.post<unknown>(`/billing_templates/${templateId}/add_subscriber/`, req)
  }

  listSubscribers(templateId: string): Promise<unknown[]> {
    return this.#http.get<unknown[]>(`/billing_templates/${templateId}/clients/`)
  }

  getSubscriber(templateId: string, clientId: string): Promise<unknown> {
    return this.#http.get<unknown>(`/billing_templates/${templateId}/clients/${clientId}/`)
  }

  updateSubscriber(templateId: string, clientId: string, req: Record<string, unknown>): Promise<unknown> {
    return this.#http.patch<unknown>(`/billing_templates/${templateId}/clients/${clientId}/`, req)
  }
}
