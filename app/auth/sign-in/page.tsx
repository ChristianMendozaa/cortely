"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Globe, AlertCircle } from "lucide-react"
import { useAuthStore } from "@/lib/auth-store"
import { PublicOnly } from "@/components/PublicOnly"

export default function SignInPage() {
  const router = useRouter()
  const { signInWithGoogle, isLoading } = useAuthStore()
  const [error, setError] = useState<string>("")

  const handleGoogleSignIn = async () => {
    setError("")
    const res = await signInWithGoogle()
    if (res?.success) {
      router.push("/app")
    } else {
      setError(res?.error || "No se pudo iniciar con Google")
    }
  }

  return (
    <PublicOnly>
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </Link>

            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-2xl">Crea Tendencia</span>
            </div>

            <h1 className="text-2xl font-bold mb-2">Bienvenido de vuelta</h1>
            <p className="text-muted-foreground">
              Inicia sesión para continuar
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Iniciar Sesión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
              >
                {/* Google "G" */}
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {isLoading ? "Conectando..." : "Continuar con Google"}
              </Button>

              {/* Separador opcional para futuras opciones SSO */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Single Sign-On
                  </span>
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                Al continuar aceptas nuestros{" "}
                <Link href="/legal/terminos" className="underline underline-offset-2">
                  Términos
                </Link>{" "}
                y{" "}
                <Link href="/legal/privacidad" className="underline underline-offset-2">
                  Política de privacidad
                </Link>.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicOnly>
  )
}
