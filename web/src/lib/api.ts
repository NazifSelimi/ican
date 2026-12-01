/*
 * A tiny helper for talking to the iCan API (the Laravel app in /api).
 *
 * Every answer from the API looks like:
 *   { success: true,  data: ... }                       when it worked
 *   { success: false, message: '...', errors: {...} }   when it didn't
 *
 * In development, Vite forwards /api to the Laravel server (see vite.config.ts).
 * On the live site, nginx sends /api to Laravel on the same domain.
 */
export const API_BASE: string = import.meta.env.VITE_API_URL ?? '/api/v1'

/** Thrown when the API says no. `fieldErrors` holds form errors, e.g. { email: ['...'] }. */
export class ApiError extends Error {
  status: number
  fieldErrors: Record<string, string[]>

  constructor(message: string, status: number, fieldErrors: Record<string, string[]> = {}) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

interface Options {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  token?: string | null
}

export async function api<T>(path: string, { method = 'GET', body, token }: Options = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res: Response
  try {
    res = await fetch(API_BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })
  } catch {
    throw new ApiError('Could not reach the server. Check your internet connection.', 0)
  }

  // Some errors (e.g. from nginx) are not JSON, so read the body carefully.
  const json = await res.json().catch(() => null)
  if (!res.ok || json?.success === false) {
    throw new ApiError(json?.message ?? `Something went wrong (${res.status}).`, res.status, json?.errors ?? {})
  }
  return json.data as T
}

/** The first error message for a form field, if there is one. */
export function fieldError(error: unknown, field: string): string | undefined {
  return error instanceof ApiError ? error.fieldErrors[field]?.[0] : undefined
}
