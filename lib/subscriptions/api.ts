// lib/subscriptions/api.ts
import type { SubscriptionInfo } from "./helpers"

export interface MeSubscriptionResponse {
  uid: string
  subscription: SubscriptionInfo | null
}

/**
 * Si estableces NEXT_PUBLIC_SUBSCRIPTIONS_API, debe ser la "base" del servicio,
 * por ejemplo: http://localhost:8000  (sin /subscriptions)
 * Este archivo añade /subscriptions automáticamente.
 */
const ENV_BASE = (process.env.NEXT_PUBLIC_SUBSCRIPTIONS_API || "").replace(/\/$/, "")
const RELATIVE_BASE = "/api/subscriptions" // usa rewrite => evita CORS

function baseUrl() {
  // Si hay ENV_BASE => usamos http://host:port/subscriptions
  // Si no hay => usamos el rewrite relativo /api/subscriptions
  return ENV_BASE ? `${ENV_BASE}/subscriptions` : RELATIVE_BASE
}

export async function fetchMySubscription(): Promise<MeSubscriptionResponse> {
  const url = `${baseUrl()}/me`
  console.log("[subscriptions/api] baseUrl =", baseUrl())
  console.log("[subscriptions/api] -> GET", url)

  const res = await fetch(url, {
    method: "GET",
    credentials: "include", // importante para cookie __session
    headers: { Accept: "application/json" },
  }).catch((e) => {
    console.warn("[subscriptions/api] network error:", e)
    throw e
  })

  console.log("[subscriptions/api] <-", res.status, res.statusText)
  const raw = await res.text()
  try {
    const json = raw ? JSON.parse(raw) : null
    console.log("[subscriptions/api] payload:", json)
    if (!res.ok) throw new Error(`subscriptions/me failed: ${res.status} ${raw}`)
    return json
  } catch (err) {
    console.warn("[subscriptions/api] parse error: raw =", raw)
    throw err
  }
}
