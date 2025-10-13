import Link from "next/link";

export const metadata = {
    title: "Política de Cookies | Cortely",
    robots: { index: true, follow: true },
};

export default function CookiesPage() {
    return (
        <main className="container mx-auto px-4 py-12 prose prose-neutral dark:prose-invert max-w-3xl">
            <div className="mb-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted no-underline"
                >
                    ← Volver al inicio
                </Link>
            </div>
            <h1>Política de Cookies</h1>
            <p><strong>Última actualización:</strong> 01/02/2025</p>

            <p>
                En Cortely utilizamos <strong>únicamente cookies necesarias</strong> para autenticar y mantener sesiones de usuario.
                No empleamos cookies de publicidad ni analíticas de terceros.
            </p>

            <h2>1) ¿Qué es una cookie?</h2>
            <p>
                Es un pequeño archivo que un servicio web almacena en tu dispositivo para recordar información esencial, como tu sesión iniciada.
            </p>

            <h2>2) Cookies que usamos</h2>
            <table>
                <thead>
                    <tr>
                        <th>Cookie / Proveedor</th>
                        <th>Finalidad</th>
                        <th>Base legal</th>
                        <th>Duración</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Cookies de Firebase Authentication (Google/Firebase)</td>
                        <td>
                            Autenticar al usuario y mantener su sesión. El conjunto exacto puede variar según el método de login,
                            pero se limita a fines de seguridad/autenticación.
                        </td>
                        <td>Ejecución del contrato / Necesarias para el servicio</td>
                        <td>Sesión o persistentes según configuración de Firebase</td>
                    </tr>
                    <tr>
                        <td><code>ct_session</code> (Cortely)</td>
                        <td>Mantener la sesión/autorización dentro de nuestro sistema (p. ej., acceso al panel y API propias).</td>
                        <td>Ejecución del contrato / Necesarias</td>
                        <td>Sesión o hasta 30 días (según configuración de seguridad)</td>
                    </tr>
                </tbody>
            </table>

            <h2>3) Gestión</h2>
            <p>
                Al ser cookies estrictamente necesarias, si las desactivas el servicio podría no funcionar correctamente
                (no podrías iniciar sesión ni acceder a tu cuenta).
            </p>

            <h2>4) Cambios</h2>
            <p>
                Podemos actualizar esta Política para reflejar cambios técnicos o legales. Revisa esta página periódicamente.
            </p>

            <h2>Contacto</h2>
            <p>Dudas sobre cookies: <a href="mailto:createndenciaoficial@gmail.com">createndenciaoficial@gmail.com</a></p>
        </main>
    );
}
