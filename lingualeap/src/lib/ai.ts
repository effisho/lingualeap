export type TutorMessage = {
  role: 'user' | 'assistant'
  content: string
}

export async function getAiTutorResponse(
  messages: TutorMessage[],
  language: string,
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined

  if (!apiKey) {
    return `Demo tutor: In ${language}, try “Hello, my name is…” and add one detail about yourself. Add VITE_OPENAI_API_KEY to enable the live OpenAI tutor.`
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.7,
      messages: [
        {
          role: 'system',
          content: `You are a friendly ${language} tutor. Correct grammar gently, give a natural better sentence, explain briefly, and encourage the learner.`,
        },
        ...messages,
      ],
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenAI request failed (${response.status}).`)
  }

  const data = await response.json() as {
    choices?: Array<{ message?: { content?: string } }>
  }
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('OpenAI returned an empty tutor response.')
  return content
}
