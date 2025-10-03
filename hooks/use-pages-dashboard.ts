// src/hooks/use-pages-dashboard.ts
import { useCallback, useEffect, useMemo, useState } from "react";
import { pagesApi, BackendPage } from "@/lib/api/pages";

export type DashboardSite = {
  id: string;
  nickname: string;
  status: "draft" | "published" | "paused";
  data: { name: string; description: string };
  meta: { views: number; whatsappClicks: number };
};

export function usePagesDashboard() {
  const [pages, setPages] = useState<DashboardSite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list: BackendPage[] = await pagesApi.list();

      const mapped: DashboardSite[] = list.map((p) => ({
        id: p.id,
        nickname: p.nickname,
        status: p.status,
        data: {
          // Fallbacks por si summary no viene aún
          name: p.summary?.name || p.nickname,
          description: p.summary?.description || "",
        },
        meta: {
          views: p.meta?.views ?? 0,
          whatsappClicks: p.meta?.whatsappClicks ?? 0,
        },
      }));

      setPages(mapped);
    } catch (e: any) {
      setError(e?.message || "Error al cargar páginas");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const remove = useCallback(async (pageId: string) => {
    await pagesApi.remove(pageId);
    setPages((prev) => prev.filter((p) => p.id !== pageId));
  }, []);

  // Mantengo analytics derivado para no tocar el Dashboard
  const analytics = useMemo(() => {
    const map: Record<string, { views: number; whatsappClicks: number }> = {};
    for (const p of pages) {
      map[p.id] = { views: p.meta.views, whatsappClicks: p.meta.whatsappClicks };
    }
    return map;
  }, [pages]);

  return { pages, analytics, loading, error, reload, remove };
}
