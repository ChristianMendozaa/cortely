"use client";

import { useState, useRef, useEffect } from "react";
import { askChat } from "@/lib/chatbot/public";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { X, MessageCircle, Send, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant" | "system"; text: string };

export function ChatbotWidget({ nickname }: { nickname: string }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "system",
      text:
        "Hola 👋 Soy el asistente de esta página. Pregúntame sobre los servicios, experiencia y contacto.",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [open, messages, loading]);

  const send = async () => {
    const question = q.trim();
    if (!question || loading) return;
    setError(null);
    setLoading(true);
    setMessages((m) => [...m, { role: "user", text: question }]);
    setQ("");

    try {
      const { answer } = await askChat(nickname, question);
      setMessages((m) => [...m, { role: "assistant", text: answer || "_Sin respuesta_" }]);
    } catch (e: any) {
      const msg = e?.message || "No se pudo obtener la respuesta.";
      setError(msg);
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "⚠️ Ocurrió un error. Intenta nuevamente." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* FAB / botón flotante */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-40 rounded-full p-4 bg-black text-white shadow-lg md:bottom-6 md:right-6"
        aria-label="Abrir chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Panel del chat */}
      {open && (
        <div
          className="
            fixed inset-x-0 bottom-0 z-40
            sm:right-6 sm:bottom-6 sm:inset-x-auto
            w-full sm:w-[380px] md:w-[420px]
            rounded-t-2xl sm:rounded-2xl
            bg-white text-gray-900 shadow-2xl border
            flex flex-col overflow-hidden
          "
          style={{ maxHeight: "80vh" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
            <div className="min-w-0">
              <p className="text-sm text-gray-500">Asistente</p>
              <h3 className="font-semibold truncate">{nickname}</h3>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded hover:bg-gray-100"
              aria-label="Cerrar chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mensajes */}
          <div ref={listRef} className="flex-1 overflow-auto px-3 py-3 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed
                  ${m.role === "user" ? "ml-auto bg-black text-white" : "bg-gray-100"}
                `}
              >
                {m.role === "assistant" ? (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      a: (props) => (
                        <a
                          {...props}
                          className="text-blue-600 underline break-words"
                          target="_blank"
                          rel="noreferrer"
                        />
                      ),
                      code: (props) => (
                        <code {...props} className="bg-gray-200 px-1 rounded text-xs" />
                      ),
                      pre: (props) => (
                        <pre
                          {...props}
                          className="bg-gray-200 p-2 rounded overflow-x-auto text-xs"
                        />
                      ),
                      ul: (props) => <ul {...props} className="list-disc pl-5" />,
                      ol: (props) => <ol {...props} className="list-decimal pl-5" />,
                      img: () => null, // evita imágenes arbitrarias
                    }}
                  >
                    {m.text}
                  </ReactMarkdown>
                ) : (
                  <span className="whitespace-pre-wrap break-words">{m.text}</span>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-2 text-gray-500 text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                Pensando…
              </div>
            )}

            {error && (
              <div className="text-xs text-red-600 bg-red-50 border border-red-200 px-2 py-1 rounded">
                {error}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t p-2">
            <div className="flex items-center gap-2">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKey}
                className="flex-1 px-3 py-2 rounded-xl border outline-none text-sm
                           focus:ring-2 focus:ring-black"
                placeholder="Escribe tu pregunta…"
                disabled={loading}
              />
              <button
                onClick={send}
                disabled={loading || !q.trim()}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl
                           bg-black text-white disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span className="hidden sm:inline text-sm">Enviar</span>
              </button>
            </div>
            <p className="mt-1 text-[11px] text-gray-500">
              Respuestas generadas desde la información del sitio. No compartas datos sensibles.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
