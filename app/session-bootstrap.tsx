// app/session-bootstrap.tsx
"use client";
import { useEffect, useRef } from "react";
import { useAuthStore } from "@/lib/auth-store";

export function SessionBootstrap() {
  const { fetchMe, clearError } = useAuthStore();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    console.log("[SessionBootstrap] mounting -> running fetchMe()");
    clearError();
    fetchMe();
  }, [fetchMe, clearError]);

  return null;
}
