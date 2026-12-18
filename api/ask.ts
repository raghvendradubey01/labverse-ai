// Vercel serverless function. Keep GEMINI_API_KEY in Vercel Environment Variables.
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return res.status(503).json({ error: 'AI instructor is not configured' })

  const { question, voltage, resistance } = req.body ?? {}
  if (typeof question !== 'string' || !question.trim() || question.length > 1000) {
    return res.status(400).json({ error: 'Please provide a question under 1000 characters.' })
  }

  const prompt = [
    'You are LabVerse AI, a friendly and accurate science lab instructor for students.',
    'Explain concepts in simple language, encourage experimentation, and keep answers concise.',
    'The current lab is an ideal Ohm\'s Law circuit. Use I = V / R and do not give real-world electrical safety instructions.',
    `Current simulator values: voltage = ${Number(voltage) || 0} V, resistance = ${Number(resistance) || 1} ohms.`,
    `Student question: ${question.trim()}`,
  ].join('\\n')

  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, maxOutputTokens: 350 } }),
    })
    const data = await response.json()
    if (!response.ok) return res.status(502).json({ error: 'The AI provider could not answer right now.' })
    const answer = data.candidates?.[0]?.content?.parts?.map((part: any) => part.text || '').join('').trim()
    if (!answer) return res.status(502).json({ error: 'No answer was returned by the AI provider.' })
    return res.status(200).json({ answer })
  } catch {
    return res.status(502).json({ error: 'Unable to reach the AI provider.' })
  }
}
