import api from "./api";

export async function getAIInsights(filters) {
  const response = await api.get("/ai-assistant/insights", {
    params: filters,
  });
  return response.data;
}

export async function askAI(question, filters) {
  const response = await api.get("/ai-assistant/ask", {
    params: { question, ...filters },
  });
  return response.data;
}
