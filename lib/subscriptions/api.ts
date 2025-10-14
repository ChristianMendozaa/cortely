// lib/subscriptions/api.ts
import type { SubscriptionInfo } from "./helpers"

export interface MeSubscriptionResponse {
  uid: string
  subscription: SubscriptionInfo | null
}

const ENV_BASE = (process.env.NEXT_PUBLIC_SUBSCRIPTIONS_API || "").replace(/\/$/, "")
const RELATIVE_BASE = "/api/subscriptions" // ← proxy same-site

function baseUrl() {
  // ⚠️ En el navegador SIEMPRE usa el proxy same-site
  if (typeof window !== "undefined") return RELATIVE_BASE

  // En SSR/Node puedes usar la base absoluta si la tienes configurada
  return ENV_BASE ? `${ENV_BASE}/subscriptions` : RELATIVE_BASE
}

export async function fetchMySubscription(): Promise<MeSubscriptionResponse> {
  const url = `${baseUrl()}/me`
  console.log("[subscriptions/api] baseUrl =", baseUrl())
  console.log("[subscriptions/api] -> GET", url)

  const res = await fetch(url, {
    method: "GET",
    credentials: "include", // necesario para __session
    headers: { Accept: "application/json" },
  })

  console.log("[subscriptions/api] <-", res.status, res.statusText)
  const raw = await res.text()
  const json = raw ? JSON.parse(raw) : null
  console.log("[subscriptions/api] payload:", json)
  if (!res.ok) throw new Error(`subscriptions/me failed: ${res.status} ${raw}`)
  return json
}
