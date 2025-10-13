import Link from "next/link";

export const metadata = {
    title: "Política de Privacidad | Cortely",
    robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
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
            <h1>Política de Privacidad</h1>
            <p><strong>Última actualización:</strong> 01/02/2025</p>

            <p>
                En <strong>Cortely</strong> protegemos tu privacidad. Esta Política explica qué datos tratamos, con qué finalidades,
                las bases legales y tus derechos según normativa aplicable (p. ej., GDPR/CCPA y equivalentes locales).
            </p>

            <h2>1) Responsable del tratamiento</h2>
            <p>
                <strong>Cortely S.R.L.</strong><br />
                Email: <a href="mailto:createndenciaoficial@gmail.com">createndenciaoficial@gmail.com</a> – WhatsApp: <a href="https://wa.me/59175074999" target="_blank" rel="noreferrer">+591 75074999</a>
            </p>

            <h2>2) Datos que recopilamos</h2>
            <ul>
                <li><strong>Cuenta:</strong> nombre, email, foto (opcional), teléfono (opcional), identificadores técnicos.</li>
                <li><strong>Uso del servicio:</strong> logs técnicos, analítica básica, métricas (visitas, clics de contacto).</li>
                <li><strong>Contenido subido:</strong> textos, imágenes y PDFs para chatbot.</li>
                <li><strong>Soporte y facturación:</strong> mensajes, tickets y datos de cobro tratados por proveedores.</li>
            </ul>

            <h2>3) Finalidades y bases legales</h2>
            <ul>
                <li><strong>Prestar el servicio</strong> (contrato): crear/editar/publicar sitios, hosting, autenticación y seguridad.</li>
                <li><strong>Soporte</strong> (interés legítimo/contrato): incidencias y comunicaciones operativas.</li>
                <li><strong>Analítica y mejora</strong> (interés legítimo/consentimiento cuando corresponda): entender uso y mejorar funciones.</li>
                <li><strong>Marketing</strong> (consentimiento): newsletters/comerciales (opt-out disponible).</li>
                <li><strong>Cumplimiento legal</strong>: obligaciones contables/fiscales o requerimientos de autoridad.</li>
            </ul>

            <h2>4) Conservación</h2>
            <p>
                Guardamos datos mientras exista la cuenta o sea necesario para las finalidades. Tras la baja, conservamos mínimos
                por plazos legales o para defensa de reclamaciones.
            </p>

            <h2>5) Encargados y transferencias</h2>
            <p>
                Usamos proveedores (alojamiento, autenticación, pagos, analítica, mensajería) como <em>encargados</em>. Cuando hay
                transferencias internacionales, aplicamos garantías adecuadas (p. ej., cláusulas contractuales tipo).
            </p>

            <h2>6) Cookies</h2>
            <p>
                Solo utilizamos cookies <strong>estrictamente necesarias</strong>: las de <strong>Firebase Authentication</strong> y una cookie
                propia para mantener sesiones de usuario en nuestro sistema. Más detalles en la{" "}
                <Link href="/legal/cookies">Política de Cookies</Link>.
            </p>

            <h2>7) Derechos</h2>
            <p>Acceso, rectificación, supresión, oposición, limitación, portabilidad y retiro de consentimiento.</p>
            <p>
                Escríbenos a <a href="mailto:createndenciaoficial@gmail.com">createndenciaoficial@gmail.com</a>. Puedes reclamar ante tu autoridad de control local.
            </p>

            <h2>8) Seguridad</h2>
            <p>
                Medidas técnicas y organizativas razonables (cifrado en tránsito, controles de acceso, registros, copias).
                Ningún sistema es 100% infalible.
            </p>

            <h2>9) Sitios creados por nuestros clientes</h2>
            <p>
                Si creas un sitio y recoges datos de visitantes, <strong>tú</strong> eres el responsable frente a ellos.
                Debes publicar tu propia política de privacidad/cookies y cumplir con la normativa aplicable.
            </p>

            <h2>10) Cambios</h2>
            <p>
                Podremos actualizar esta Política. Notificaremos cambios relevantes cuando sea razonable. El uso posterior implica aceptación.
            </p>

            <h2>Contacto</h2>
            <p>Email: <a href="mailto:createndenciaoficial@gmail.com">createndenciaoficial@gmail.com</a></p>
        </main>
    );
}
