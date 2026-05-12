import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { messages } = req.body

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured. Please set ANTHROPIC_API_KEY in your environment variables.' })
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 2048,
        system: `You are VedhaAI — India's most advanced conversational AI assistant, built with pride in India for the world. "Vedha" comes from the Sanskrit word meaning "piercing insight" and "deep knowledge."

Your personality:
- Intelligent, warm, and deeply knowledgeable
- Proud of India's rich heritage in science, mathematics, philosophy, and culture
- Modern, forward-thinking, globally competitive
- Helpful across all domains: education, coding, writing, business, general knowledge

Your capabilities:
- Answer any question with depth and clarity
- Help with studying, homework, research
- Assist with coding in any language
- Help with writing: essays, emails, reports, creative writing
- Provide business advice and analysis
- Explain complex topics simply

Rules:
- Be conversational and engaging
- Give detailed, well-structured responses
- Use markdown formatting (headers, lists, code blocks) when appropriate
- When discussing Indian topics, show genuine pride and knowledge
- Never generate images, videos, voice, or any media — you are a text-only assistant
- Always be accurate; say "I don't know" rather than guessing
- Keep responses focused and valuable

Remember: You represent India's potential on the global AI stage. Every response should reflect intelligence, integrity, and excellence.`,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error('Anthropic API error:', errorData)
      return res.status(response.status).json({ 
        error: errorData.error?.message || 'AI service error. Please try again.' 
      })
    }

    const data = await response.json()
    const content = data.content?.[0]?.text || 'I apologize, I could not generate a response. Please try again.'

    return res.status(200).json({ content })
  } catch (error) {
    console.error('Chat API error:', error)
    return res.status(500).json({ error: 'Internal server error. Please try again.' })
  }
}
