import { DodeSoftApiError, DodeSoftNetworkError } from "../errors.js"

export interface RequestOptions {
  method: string
  path: string
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
}

export class HttpTransport {
  readonly #baseUrl: string
  readonly #apiKey: string

  constructor(apiKey: string, baseUrl: string) {
    this.#apiKey = apiKey
    this.#baseUrl = baseUrl.replace(/\/$/, "")
  }

  async request<T>(opts: RequestOptions): Promise<T> {
    const url = new URL(this.#baseUrl + opts.path)
    if (opts.params) {
      for (const [k, v] of Object.entries(opts.params)) {
        if (v !== undefined) url.searchParams.set(k, String(v))
      }
    }

    const headers: HeadersInit = {
      Authorization: `Bearer ${this.#apiKey}`,
      Accept: "application/json",
    }
    let body: BodyInit | undefined
    if (opts.body !== undefined) {
      headers["Content-Type"] = "application/json"
      body = JSON.stringify(opts.body)
    }

    let response: Response
    try {
      response = await fetch(url, { method: opts.method, headers, body })
    } catch (err) {
      throw new DodeSoftNetworkError((err as Error).message, err)
    }

    const raw = await response.text()

    if (!response.ok) {
      let code: string | null = null
      let message = raw
      try {
        const parsed = JSON.parse(raw) as Record<string, unknown>
        const all = parsed["__all__"] as Record<string, string> | undefined
        code = all?.["code"] ?? null
        message = all?.["message"] ?? raw
      } catch {
        // raw error body is not JSON — use as-is
      }
      throw new DodeSoftApiError({ statusCode: response.status, code, message, raw })
    }

    if (!raw || response.status === 204) return undefined as T
    return JSON.parse(raw) as T
  }

  get<T>(path: string, params?: RequestOptions["params"]): Promise<T> {
    return this.request<T>({ method: "GET", path, params })
  }

  post<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>({ method: "POST", path, body })
  }

  put<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>({ method: "PUT", path, body })
  }

  patch<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>({ method: "PATCH", path, body })
  }

  delete(path: string): Promise<void> {
    return this.request<void>({ method: "DELETE", path })
  }
}
