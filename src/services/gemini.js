export async function analyzeNews(text) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  const prompt = `You are an expert fact-checker. Analyze this news and return ONLY valid JSON, no markdown, no backticks, no extra text.

News: "${text}"

JSON:
{
  "score": <0-100>,
  "verdict": "<FAKE|MISLEADING|UNVERIFIED|CREDIBLE>",
  "summary": "<2-3 sentences>",
  "reasoning": "<3-4 sentences>",
  "red_flags": ["<flag1>", "<flag2>"],
  "credibility_signals": ["<signal1>", "<signal2>"],
  "sources": [
    {"name": "<name>", "url": "<url>", "description": "<why>"},
    {"name": "<name>", "url": "<url>", "description": "<why>"},
    {"name": "<name>", "url": "<url>", "description": "<why>"}
  ],
  "category": "<Politics|Health|Science|Technology|Finance|Entertainment|Other>"
}`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1024,
      temperature: 0.3
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || JSON.stringify(data));
  }

  const raw = data.choices[0].message.content.replace(/```json|```/g, "").trim();
  return JSON.parse(raw);
}