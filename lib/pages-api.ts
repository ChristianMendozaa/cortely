// lib/pages-api.ts
export type PageDraftResp = {
  id: string
  uid: string
  nickname: string
  templateId: string
  status: "draft" | "published" | "paused"
  updatedAt?: string
  blueprintMeta?: Record<string, any> | null
  draft?: Record<string, any> | null
  content?: Record<string, any> | null // back-compat
}

export type PagePublishedResp = {
  id: string
  nickname: string
  templateId: string
  status: "published"
  updatedAt?: string
  blueprintMeta?: Record<string, any> | null
  content: Record<string, any>
}

function assertOk(res: Response) {
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
}

/** Privado: obtiene el draft por PageId */
export async function fetchDraftByPageId(pageId: string): Promise<PageDraftResp> {
  const res = await fetch(`/api/pages/pages/draft/${pageId}`, {
    method: "GET",
    credentials: "include",
    headers: { "Accept": "application/json" },
    cache: "no-store",
  })
  assertOk(res)
  return res.json()
}

/** Privado: guarda TODO el draft (PUT) */
export async function putDraft(pageId: string, draft: Record<string, any>) {
  const res = await fetch(`/api/pages/pages/${pageId}/draft`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ draft }),
  })
  assertOk(res)
  return res.json() as Promise<PageDraftResp>
}

/** Privado: publica la página */
export async function publishPage(pageId: string) {
  const res = await fetch(`/api/pages/pages/${pageId}/publish`, {
    method: "POST",
    credentials: "include",
  })
  assertOk(res)
  return res.json() as Promise<{ id: string; nickname: string; templateId: string; status: "published" } >
}

/** Público: obtiene el contenido publicado por nickname */
export async function fetchPublishedByNickname(nickname: string): Promise<PagePublishedResp> {
  const res = await fetch(`/api/pages/pages/published/${nickname}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
    cache: "no-store",
  })
  assertOk(res)
  return res.json()
}
