export const maxDuration = 60

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()
    if (!prompt) return Response.json({ error: 'Prompt is required' }, { status: 400 })

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) return Response.json({ error: 'API key missing' }, { status: 503 })

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.9, maxOutputTokens: 1024 }
        })
      }
    )

    const data = await response.json()
    if (!response.ok) return Response.json({ error: data?.error?.message || 'API error' }, { status: response.status })

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) return Response.json({ error: 'No content returned' }, { status: 500 })

    return Response.json({ text: text.trim() })
  } catch (error) {
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}
