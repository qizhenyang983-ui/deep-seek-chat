export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return res.status(500).json({ error: "服务器尚未配置 DEEPSEEK_API_KEY 环境变量" });
  try {
    const { messages, model = "deepseek-flash", thinking = false } = req.body || {};
    const allowed = new Set(["deepseek-flash", "deepseek-v4-pro"]);
    if (!allowed.has(model)) return res.status(400).json({ error: "不支持的模型" });
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 80) {
      return res.status(400).json({ error: "消息格式不正确" });
    }
    const safeMessages = messages.map(m => {
      if (!["user", "assistant"].includes(m.role) || typeof m.content !== "string") throw new Error("消息格式不正确");
      return { role: m.role, content: m.content.slice(0, 30000) };
    });
    const upstream = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model, messages: safeMessages,
        thinking: { type: thinking ? "enabled" : "disabled" },
        max_tokens: 8192
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data?.error?.message || "DeepSeek API 请求失败" });
    return res.status(200).json({ reply: data?.choices?.[0]?.message?.content || "" });
  } catch (err) {
    return res.status(400).json({ error: err.message || "请求处理失败" });
  }
}