// Modelos con plan gratuito. Cada id tiene el formato "<proveedor>/<modelo>".
// El proveedor ("google", "groq" u "openrouter") decide qué clave de API se usa
// (ver lib/ai/providers.ts). Los planes gratuitos cambian seguido: si un modelo
// deja de responder, se corrige acá.
export const DEFAULT_CHAT_MODEL = "google/gemini-2.5-flash";

export const titleModel = {
  id: "google/gemini-2.5-flash-lite",
  name: "Gemini 2.5 Flash-Lite",
  provider: "google",
  description: "Fast model for title generation",
};

export type ModelCapabilities = {
  tools: boolean;
  vision: boolean;
  reasoning: boolean;
};

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
  capabilities: ModelCapabilities;
  reasoningEffort?: "low" | "medium" | "high";
};

export const chatModels: ChatModel[] = [
  {
    id: "google/gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "google",
    description: "Google, equilibrado, con imágenes y herramientas",
    capabilities: { tools: true, vision: true, reasoning: true },
  },
  {
    id: "google/gemini-2.5-flash-lite",
    name: "Gemini 2.5 Flash-Lite",
    provider: "google",
    description: "Google, el más rápido y con más cupo gratis",
    capabilities: { tools: true, vision: true, reasoning: false },
  },
  {
    id: "groq/llama-3.3-70b-versatile",
    name: "Llama 3.3 70B",
    provider: "groq",
    description: "Groq, muy rápido, con herramientas",
    capabilities: { tools: true, vision: false, reasoning: false },
  },
  {
    id: "groq/openai/gpt-oss-120b",
    name: "GPT OSS 120B",
    provider: "groq",
    description: "Groq, razonamiento abierto de 120B",
    capabilities: { tools: true, vision: false, reasoning: true },
    reasoningEffort: "low",
  },
  {
    id: "openrouter/meta-llama/llama-3.3-70b-instruct:free",
    name: "Llama 3.3 70B (OpenRouter)",
    provider: "openrouter",
    description: "OpenRouter, versión gratuita",
    capabilities: { tools: true, vision: false, reasoning: false },
  },
  {
    id: "openrouter/openai/gpt-oss-20b:free",
    name: "GPT OSS 20B (OpenRouter)",
    provider: "openrouter",
    description: "OpenRouter, razonamiento compacto gratuito",
    capabilities: { tools: true, vision: false, reasoning: true },
    reasoningEffort: "low",
  },
];

export function getCapabilities(): Record<string, ModelCapabilities> {
  return Object.fromEntries(chatModels.map((m) => [m.id, m.capabilities]));
}

export const isDemo = process.env.IS_DEMO === "1";

export function getActiveModels(): ChatModel[] {
  return chatModels;
}

export const allowedModelIds = new Set(chatModels.map((m) => m.id));

export const modelsByProvider = chatModels.reduce(
  (acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  },
  {} as Record<string, ChatModel[]>
);
