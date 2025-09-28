// components/protected-page.tsx
"use client";
import { useAuthStore } from "@/lib/auth-store";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ProtectedPage({ children }: { children: React.ReactNode }) {
  const { user, isLoading, bootstrapped } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    console.log("[ProtectedPage] effect ->", { bootstrapped, isLoading, user });
    if (bootstrapped && !isLoading && !user) {
      console.log("[ProtectedPage] redirecting to /auth/sign-in");
      router.replace("/auth/sign-in");
    }
  }, [bootstrapped, isLoading, user, router]);

  if (!bootstrapped || isLoading) {
    console.log("[ProtectedPage] waiting (bootstrapped=false or isLoading=true)...");
    return <div className="p-4 text-center">Cargando...</div>;
  }

  if (!user) {
    console.log("[ProtectedPage] no user after bootstrap -> null");
    return null;
  }

  return <>{children}</>;
}
