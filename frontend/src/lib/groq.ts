import Groq from 'groq-sdk';

export type LLMRole = 'farmer' | 'buyer';

export const GROQ_MODEL = process.env.LLM_MODEL || process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

// Map of clients per role
const clients: Partial<Record<LLMRole, Groq>> = {};

export function getGroqClient(role: LLMRole = 'buyer'): Groq {
  if (!clients[role]) {
    let apiKey: string | undefined;

    if (role === 'farmer') {
      apiKey =
        process.env.FARMER_LLM_API_KEY ||
        process.env.GROQ_API_KEY_FARMER ||
        process.env.FARMER_API_KEY;
    } else {
      apiKey =
        process.env.BUYER_LLM_API_KEY ||
        process.env.GROQ_API_KEY_BUYER ||
        process.env.BUYER_API_KEY;
    }

    if (!apiKey) {
      apiKey = process.env.GROQ_API_KEY || process.env.LLM_API_KEY;
    }

    if (!apiKey || apiKey === 'masukan_disini') {
      const keyName = role === 'farmer' ? 'GROQ_API_KEY_FARMER' : 'GROQ_API_KEY_BUYER';
      throw new Error(
        `${keyName} atau GROQ_API_KEY belum diset. Buka frontend/.env.local dan masukkan API key.`
      );
    }

    const baseURL = process.env.LLM_BASE_URL || process.env.GROQ_BASE_URL;
    clients[role] = new Groq({
      apiKey,
      ...(baseURL ? { baseURL } : {}),
    });
  }

  return clients[role]!;
}

export function getLLMModel(role: LLMRole = 'buyer'): string {
  if (role === 'farmer') {
    return process.env.LLM_MODEL_FARMER || process.env.FARMER_LLM_MODEL || GROQ_MODEL;
  }
  return process.env.LLM_MODEL_BUYER || process.env.BUYER_LLM_MODEL || GROQ_MODEL;
}

export async function groqChat(
  systemPrompt: string,
  userMessage: string,
  temperature = 0.4,
  maxTokens = 1024,
  role: LLMRole = 'buyer'
): Promise<string> {
  const groq = getGroqClient(role);
  const model = getLLMModel(role);
  const completion = await groq.chat.completions.create({
    model,
    temperature,
    max_tokens: maxTokens,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
  });
  const raw = completion.choices[0]?.message?.content ?? '';
  // Strip <think>...</think> reasoning blocks emitted by Qwen3 and similar models
  return raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

export async function groqChatStream(
  systemPrompt: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  role: LLMRole = 'buyer'
) {
  const groq = getGroqClient(role);
  const model = getLLMModel(role);
  return groq.chat.completions.create({
    model,
    temperature: 0.5,
    max_tokens: 1024,
    stream: true,
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
  });
}
