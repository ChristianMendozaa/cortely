export type SubscriptionStatus = "active" | "canceled" | "trialing" | "past_due" | "none"

export interface SubscriptionInfo {
  status: SubscriptionStatus
  plan?: string | null
  subscription_start?: string | null
  subscription_end?: string | null
  will_cancel_at_period_end: boolean
  cancel_at?: string | null
  cancel_reason?: string | null
  updated_at: string
}

export function isSubscriptionValid(sub?: SubscriptionInfo | null): boolean {
  if (!sub) return false
  if (!sub.status || sub.status === "none" || sub.status === "canceled") return false

  // Debe estar activa o en trial
  const okStatus = sub.status === "active" || sub.status === "trialing"
  if (!okStatus) return false

  // Si hay fecha de fin, aún debe ser futura
  if (sub.subscription_end) {
    const end = new Date(sub.subscription_end).getTime()
    if (Number.isFinite(end) && end <= Date.now()) return false
  }
  return true
}

export function daysLeft(sub?: SubscriptionInfo | null): number {
  if (!sub?.subscription_end) return 999 // ilimitado / sin fecha
  const end = new Date(sub.subscription_end).getTime()
  if (!Number.isFinite(end)) return 0
  const diff = end - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}
