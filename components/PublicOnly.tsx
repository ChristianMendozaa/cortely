// components/public-only.tsx
"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";

export function PublicOnly({ children }: { children: React.ReactNode }) {
  const { bootstrapped, isLoading, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    console.log("[PublicOnly] state:", { bootstrapped, isLoading, user });
    if (bootstrapped && !isLoading && user) {
      console.log("[PublicOnly] logged-in -> redirect /app");
      router.replace("/app");
    }
  }, [bootstrapped, isLoading, user, router]);

  if (!bootstrapped || isLoading) {
    return <div className="p-4 text-center">Cargando...</div>;
  }

  if (user) return null;

  return <>{children}</>;
}
