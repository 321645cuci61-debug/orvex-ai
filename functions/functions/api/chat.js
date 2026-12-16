
export async function onRequestPost({ request, env }) {
  if (!env.OPENAI_API_KEY) {
    return json({ error: "API anahtarı eklenmeli." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Geçersiz istek." }, 400);
  }

  if (!Array.isArray(body.messages) || !body.messages.length || body.messages.length > 30) {
    return json({ error: "Mesaj biçimi geçersiz." }, 400);
  }

  const messages = body.messages
    .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
    .slice(-20)
    .map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json({ error: "Kullanıcı mesajı bulunamadı." }, 400);
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Sen ORVEX adlı yardımcı yapay zekâsın. Türkçe ve açık yanıtlar ver." },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 1200
      })
    });

    if (!upstream.ok) return json({ error: "AI hizmetine ulaşılamıyor." }, 502);

    const result = await upstream.json();
    const reply = result.choices?.[0]?.message?.content;
    if (!reply?.trim()) return json({ error: "Boş yanıt." }, 502);

    return json({ reply: reply.trim() });
  } catch {
    return json({ error: "Sunucu bağlantı hatası." }, 502);
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
