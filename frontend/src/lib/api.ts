import type { LeadPayload, WaitlistPayload, Product } from '../types'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(err || `HTTP ${res.status}`)
  }
  return res.json() as Promise<T>
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() as Promise<T>
}

export const api = {
  submitLead: (payload: LeadPayload) =>
    post<{ ok: boolean; id: string }>('/lead', payload),

  joinWaitlist: (payload: WaitlistPayload) =>
    post<{ ok: boolean }>('/waitlist', payload),

  getProducts: () => get<Product[]>('/products'),

  health: () => get<{ status: string }>('/health'),
}
