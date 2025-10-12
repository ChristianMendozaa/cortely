import type { SubscriptionInfo } from "./helpers"

export interface MeSubscriptionResponse {
  uid: string
  subscription: SubscriptionInfo
}

const RELATIVE_BASE = "/api/subscriptions"
const ENV_BASE = process.env.NEXT_PUBLIC_SUBSCRIPTIONS_API || ""

// Construye la URL base más segura para cookies.
function baseUrl() {
  const b = ENV_BASE || RELATIVE_BASE
  console.log("[subscriptions/api] baseUrl =", b)
  return b
}

export async function fetchMySubscription(): Promise<MeSubscriptionResponse> {
  const url = `${baseUrl()}/me`
  console.log("[subscriptions/api] GET", url, "(credentials: include)")
  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  console.log("[subscriptions/api] <-", res.status)
  if (!res.ok) {
    const txt = await res.text().catch(() => "")
    console.warn("[subscriptions/api] error body:", txt)
    throw new Error(`subscriptions/me failed: ${res.status} ${txt}`)
  }
  const json = await res.json()
  console.log("[subscriptions/api] payload:", json)
  return json
}
