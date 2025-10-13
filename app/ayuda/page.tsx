// app/ayuda/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Centro de Ayuda | Cortely",
  robots: { index: true, follow: true },
};

export default function HelpCenterPage() {
  return (
    <main className="container mx-auto px-4 py-12 max-w-3xl">
      {/* Volver al inicio */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted no-underline"
        >
          ← Volver al inicio
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-2">Centro de Ayuda</h1>
      <p className="text-muted-foreground mb-8">
        Encuentra respuestas rápidas o contáctanos para obtener soporte.
      </p>

      {/* Buscador (estático) */}
      <div className="mb-8">
        <input
          type="search"
          placeholder="Buscar (ej.: publicar página, plan, pagos)…"
          className="w-full rounded-md border px-4 py-3"
          aria-label="Buscar en Centro de Ayuda"
        />
      </div>

      {/* Categorías rápidas */}
      <div className="grid gap-4 md:grid-cols-2 mb-10">
        <Link
          href="/legal/terminos"
          className="rounded-lg border p-4 hover:bg-muted no-underline"
        >
          <h3 className="font-semibold mb-1">Términos y Condiciones</h3>
          <p className="text-sm text-muted-foreground">
            Reglas de uso, responsabilidades y límites del servicio.
          </p>
        </Link>

        <Link
          href="/legal/privacidad"
          className="rounded-lg border p-4 hover:bg-muted no-underline"
        >
          <h3 className="font-semibold mb-1">Privacidad</h3>
          <p className="text-sm text-muted-foreground">
            Cómo tratamos tus datos personales.
          </p>
        </Link>

        <Link
          href="/legal/cookies"
          className="rounded-lg border p-4 hover:bg-muted no-underline"
        >
          <h3 className="font-semibold mb-1">Cookies</h3>
          <p className="text-sm text-muted-foreground">
            Cookies usadas por autenticación (Firebase) y la plataforma.
          </p>
        </Link>

        <Link
          href="/auth/sign-in"
          className="rounded-lg border p-4 hover:bg-muted no-underline"
        >
          <h3 className="font-semibold mb-1">Cuenta y Acceso</h3>
          <p className="text-sm text-muted-foreground">
            Crear cuenta y iniciar sesión.
          </p>
        </Link>
      </div>

      {/* FAQ breve */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">¿Cómo publico mi página?</h2>
          <p className="text-sm text-muted-foreground">
            Entra a <strong>Mis Sitios</strong> → <strong>Editar</strong> → realiza cambios →
            usa el botón <strong>Publicar</strong>. Los cambios se reflejan al instante.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">¿Cómo contacto soporte?</h2>
          <p className="text-sm text-muted-foreground">
            Escríbenos por WhatsApp al{" "}
            <a
              className="underline"
              href="https://wa.me/59175074999"
              target="_blank"
              rel="noreferrer"
            >
              +591 75074999
            </a>{" "}
            o por correo a{" "}
            <a className="underline" href="mailto:createndenciaoficial@gmail.com">
              createndenciaoficial@gmail.com
            </a>.
          </p>
        </div>
      </section>
    </main>
  );
}
