export async function GET() {
  const geminiKey = process.env.GEMINI_API_KEY
  
  if (!geminiKey || geminiKey === 'your_gemini_api_key_here') {
    return Response.json({ status: 'error', message: 'GEMINI_API_KEY not set in .env.local' })
  }

  try {
    // Test gemini-2.0-flash first
    let response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Say exactly: API working' }] }],
          generationConfig: { maxOutputTokens: 10 }
        })
      }
    )

    let modelUsed = 'gemini-2.0-flash'
    if (!response.ok) {
      // Try 1.5
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: 'Say exactly: API working' }] }],
            generationConfig: { maxOutputTokens: 10 }
          })
        }
      )
      modelUsed = 'gemini-1.5-flash'
    }

    const data = await response.json()
    if (!response.ok) {
      return Response.json({ status: 'error', code: response.status, message: data?.error?.message || 'Failed' })
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    return Response.json({ status: 'success', message: 'Gemini API is working!', response: text, model: modelUsed })
  } catch (e) {
    return Response.json({ status: 'error', message: e instanceof Error ? e.message : 'Unknown error' })
  }
}
