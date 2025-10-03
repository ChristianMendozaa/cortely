// src/lib/api/pages.ts
export const API_BASE = "/api/pages";        // endpoints de páginas
const NICKS_BASE = "/api/nicknames";         // endpoints de nicknames

export type BackendPage = {
  id: string;
  uid: string;
  nickname: string;
  templateId: string;
  status: "draft" | "published" | "paused";
  meta?: {
    views?: number;
    whatsappClicks?: number;
    lastEventAt?: string | null;
  };
  createdAt?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
  summary?: {
    name: string;
    description: string;
  };
};

export type PageDetail = BackendPage & {
  draft?: any;   // estructura del blueprint completo
  content?: any; // estructura publicada completa
};

type ApiInit = RequestInit & { json?: any };

async function apiFetch<T>(base: string, path: string, init?: ApiInit): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init?.headers || {}),
  };
  const res = await fetch(`${base}${path}`, {
    ...init,
    method: init?.method || "GET",
    credentials: "include",
    headers,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
  });

  // HEAD: devolvemos el Response tal cual
  if (init?.method === "HEAD") return res as unknown as T;

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`API ${res.status} ${res.statusText}: ${txt || path}`);
  }
  return res.json() as Promise<T>;
}

export const pagesApi = {
  // PAGES
  list: () => apiFetch<BackendPage[]>(API_BASE, "/pages"),
  get: (id: string) => apiFetch<PageDetail>(API_BASE, `/pages/${id}`),
  remove: (id: string) => apiFetch<{ ok?: boolean; deleted?: boolean }>(API_BASE, `/pages/${id}`, { method: "DELETE" }),
  create: (payload: { nickname: string; blueprintId: string }) =>
    apiFetch<BackendPage>(API_BASE, "/pages", { method: "POST", json: payload }),

  // NICKNAMES (nuevo base)
  nicknameHead: async (nickname: string): Promise<{ available: boolean; reason: string }> => {
    const res = await apiFetch<Response>(NICKS_BASE, `/${encodeURIComponent(nickname)}`, { method: "HEAD" });
    if (res.status === 404) return { available: true, reason: "ok" };
    const reason = res.headers.get("X-Reason") || "taken";
    return { available: false, reason };
  },

  nicknameAvailability: (nickname: string, suggest = true, limit = 5) =>
    apiFetch<{
      input: string;
      normalized: string;
      valid: boolean;
      available: boolean;
      reason: "ok" | "invalid" | "reserved" | "taken";
      suggestions?: string[];
    }>(NICKS_BASE, `/${encodeURIComponent(nickname)}/availability?suggest=${suggest}&limit=${limit}`),
};
