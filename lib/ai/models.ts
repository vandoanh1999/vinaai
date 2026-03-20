// VinaAI — powered by Google Gemini (free tier)
export const DEFAULT_CHAT_MODEL = "gemini-2.5-flash-lite";

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  // Google Gemini models (free tier)
  {
    id: "gemini-2.5-flash-lite",
    name: "Gemini Flash Lite",
    provider: "google",
    description: "Siêu nhanh, phù hợp mọi cuộc trò chuyện",
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini Flash",
    provider: "google",
    description: "Cân bằng tốc độ và trí tuệ",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini Pro",
    provider: "google",
    description: "Mô hình mạnh nhất, suy luận sâu",
  },
];

// Group models by provider for UI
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
