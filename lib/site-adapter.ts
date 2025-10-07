// lib/site-adapter.ts
import type { PageDraftResp, PagePublishedResp } from "./pages-api"

export type Site = {
  id: string
  ownerId: string
  nickname: string
  template: string
  status: "draft" | "published" | "paused"
  data: any
  chatbotActive?: boolean
}

export function pageDraftToSite(resp: PageDraftResp, ownerId: string): Site {
  // robusto ante respuestas antiguas que envían payload en `content`
  const data = (resp.draft ?? resp.content ?? {}) as Record<string, any>
  return {
    id: resp.id,
    ownerId,
    nickname: resp.nickname,
    template: resp.templateId,
    status: resp.status,
    data,
  }
}

export function pagePublishedToSite(resp: PagePublishedResp): Site {
  return {
    id: resp.id,
    ownerId: "",
    nickname: resp.nickname,
    template: resp.templateId,
    status: resp.status,
    data: resp.content,
    chatbotActive: (resp as any).chatbotActive ?? undefined,
  }
}
