// lib/chatbot/api.ts
export async function activateChatbot(nickname: string, file: File) {
  const form = new FormData()
  form.append("nickname", nickname)
  form.append("file", file)

  const res = await fetch("/api/chatbot/activate", {
    method: "POST",
    body: form,
    credentials: "include",
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`Activación falló (${res.status}): ${text || "sin detalle"}`)
  }
  return res.json().catch(() => ({}))
}

export async function deactivateChatbot(nickname: string) {
  const res = await fetch("/api/chatbot/deactivate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nickname }),
    credentials: "include",
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`Desactivación falló (${res.status}): ${text || "sin detalle"}`)
  }
  return res.json().catch(() => ({}))
}
