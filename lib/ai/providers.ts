import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { customProvider } from "ai";
import { isTestEnvironment } from "../constants";
import { titleModel } from "./models";

export const myProvider = isTestEnvironment
  ? (() => {
      const { chatModel, titleModel } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "title-model": titleModel,
        },
      });
    })()
  : null;

// Las claves se leen de las variables de entorno (ver .env.example).
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });

const openrouter = createOpenAICompatible({
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

// "groq/openai/gpt-oss-120b" -> proveedor "groq", modelo "openai/gpt-oss-120b"
function splitModelId(modelId: string) {
  const index = modelId.indexOf("/");
  return {
    provider: modelId.slice(0, index),
    model: modelId.slice(index + 1),
  };
}

export function getLanguageModel(modelId: string) {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel(modelId);
  }

  const { provider, model } = splitModelId(modelId);
  switch (provider) {
    case "google":
      return google(model);
    case "groq":
      return groq(model);
    case "openrouter":
      return openrouter.chatModel(model);
    default:
      throw new Error(`Proveedor de modelos desconocido: ${provider}`);
  }
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }
  return getLanguageModel(titleModel.id);
}
