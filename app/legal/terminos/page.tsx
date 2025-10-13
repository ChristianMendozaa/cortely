import Link from "next/link";

export const metadata = {
    title: "Términos y Condiciones | Cortely",
    robots: { index: true, follow: true },
};

export default function TerminosPage() {
    return (
        <main className="container mx-auto px-4 py-12 prose prose-neutral dark:prose-invert max-w-3xl">
            {/* Botón de volver a inicio */}
            <div className="mb-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted no-underline"
                >
                    ← Volver al inicio
                </Link>
            </div>
            <h1>Términos y Condiciones de Uso</h1>
            <p><strong>Última actualización:</strong> 01/02/2025</p>

            <p>
                Estos Términos y Condiciones regulan el acceso y uso de la plataforma.
                {/* <strong> Cortely</strong> (“la <strong>Plataforma</strong>”) operada por <strong>Cortely S.R.L.</strong> (“<strong>Cortely</strong>”, “nosotros”).
        Al utilizar la Plataforma, aceptas estos Términos. Si no estás de acuerdo, no utilices la Plataforma. */}
            </p>

            <h2>1. Servicio</h2>
            <p>
                Cortely permite crear y publicar sitios web y componentes asociados (p. ej., chatbot, analítica básica y
                conectores de mensajería). Podemos modificar o discontinuar funcionalidades para mantener la seguridad y la disponibilidad del servicio.
            </p>

            <h2>2. Cuentas y elegibilidad</h2>
            <ul>
                <li>Debes tener 18+ años o mayoría de edad aplicable en tu país.</li>
                <li>Eres responsable de la veracidad de los datos, la confidencialidad de tus credenciales y toda actividad en tu cuenta.</li>
                <li>Podemos suspender o cancelar cuentas por incumplimientos o riesgos de seguridad.</li>
            </ul>

            <h2>3. Contenido del usuario</h2>
            <ul>
                <li>Conservas la titularidad de tu contenido. Nos otorgas una licencia mundial, no exclusiva y revocable para alojarlo y mostrarlo con el fin de prestar el servicio.</li>
                <li>Prohibido subir contenido ilícito, difamatorio, que infrinja derechos de terceros, malware o spam.</li>
                <li>Eres responsable de obtener permisos de uso de imágenes, marcas y obras de terceros.</li>
            </ul>

            <h2>4. Uso aceptable</h2>
            <p>
                No puedes: (i) vulnerar la ley; (ii) descompilar, hacer ingeniería inversa o eludir medidas de seguridad;
                (iii) usar la Plataforma para fraudes, phishing o envíos masivos no solicitados; (iv) afectar la disponibilidad del
                servicio de otros usuarios.
            </p>

            <h2>5. Planes, pagos y renovaciones</h2>
            <ul>
                <li>Los precios y características figuran en la sección de precios.</li>
                <li>Las suscripciones se renuevan automáticamente hasta su cancelación desde tu cuenta.</li>
                <li>No hay reembolsos prorrateados salvo exigencia legal.</li>
                <li>Podemos ajustar tarifas con aviso razonable.</li>
            </ul>

            <h2>6. Propiedad intelectual</h2>
            <p>
                La Plataforma, software, marcas y diseños pertenecen a Cortely o a sus licenciantes. No se transfiere titularidad por el uso del servicio.
            </p>

            <h2>7. Privacidad y datos</h2>
            <p>
                El tratamiento de datos personales se rige por nuestra{" "}
                <Link href="/legal/privacidad">Política de Privacidad</Link>. Si captas datos en sitios creados con Cortely,
                debes informar a tus visitantes y cumplir la{" "}
                <Link href="/legal/cookies">Política de Cookies</Link>.
            </p>

            <h2>8. Disponibilidad y soporte</h2>
            <p>
                Procuramos una alta disponibilidad, sin garantía de continuidad ininterrumpida.
                El soporte se brinda por los canales indicados (p. ej., WhatsApp/Correo).
            </p>

            <h2>9. Garantías y limitación de responsabilidad</h2>
            <ul>
                <li>El servicio se ofrece “tal cual”. En la máxima medida permitida, excluimos garantías implícitas.</li>
                <li>No respondemos por lucro cesante, pérdida de datos ni daños indirectos.</li>
                <li>La responsabilidad total agregada se limita al importe pagado por el usuario en los 12 meses previos al evento.</li>
            </ul>

            <h2>10. Indemnidad</h2>
            <p>
                Indemnizas a Cortely frente a reclamaciones de terceros derivadas de tu contenido o uso ilícito de la Plataforma.
            </p>

            <h2>11. Suspensión y terminación</h2>
            <p>
                Podemos suspender o cancelar el acceso por incumplimientos, riesgos de seguridad o requerimientos legales.
                Puedes cancelar cuando quieras; tras la baja podremos eliminar tu contenido pasado un periodo razonable.
            </p>

            <h2>12. Cambios</h2>
            <p>
                Podemos actualizar estos Términos. Si el cambio es sustancial, procuraremos notificarte. El uso continuado implica aceptación.
            </p>

            <h2>13. Ley aplicable y jurisdicción</h2>
            <p>
                Se rigen por las leyes de Bolivia. Cualquier disputa se somete a los tribunales competentes de Santa Cruz de la Sierra, salvo normas imperativas.
            </p>

            <h2>14. Contacto</h2>
            <p>
                Email: <a href="mailto:createndenciaoficial@gmail.com">createndenciaoficial@gmail.com</a><br />
                WhatsApp: <a href="https://wa.me/59175074999" target="_blank" rel="noreferrer">+591 75074999</a>
            </p>
        </main>
    );
}
