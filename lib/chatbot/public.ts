// lib/chatbot/public.ts
export type ChatAnswer = { answer: string };

export async function askChat(nickname: string, question: string): Promise<ChatAnswer> {
  const res = await fetch("/api/chatbot/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nickname, question }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Chat error (${res.status}): ${text || "sin detalle"}`);
  }

  // backend devuelve { answer: string } (markdown)
  return res.json();
}
