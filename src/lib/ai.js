export async function explainExpression(expr, result) {
  if (!expr || !result) {
    return "Type something (e.g., (3+5), press =, then click Ask AI";
  }

  const key = import.meta.env.VITE_OPENROUTER_API_KEY;

  if (!key) {
    return "Missing API Key";
  }

  const systemPrompt =
    "You are a kind math tutor for absolute beginners. Explain like you are talking to a 10-year-old. " +
    "Use everyday words; be gentle and encouraging. Use 3–7 short bullet steps (each step 4–12 words). " +
    "Do NOT invent new numbers or change the expression. If order of operations matters, explain it simply. " +
    "Do NOT use symbols (no ≈, ⇒, =/, LaTeX, or code). End with one short recap line prefixed with 'Recap:'.";

  const userPrompt =
    `Expression: ${expr}\n` +
    `Result: ${result}\n` +
    `Explain the calculation simply in 3–7 bullet steps. Use plain text only, no symbols, no extra commentary.`;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "HTTP-Referer": "http://localhost:5173/",
        "X-Title": "AI-Calculator",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-flash-1.5",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
      }),
    });

    if (!res.ok) {
      return "AI request failed. Check your key, model name or network.";
    }

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content.trim();
    return text || "No explanation received.";
  } catch (error) {
    console.log(error);
  }
}
