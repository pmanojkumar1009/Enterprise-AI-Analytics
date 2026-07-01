import api from "./api";

export async function globalSearch(query, filters) {
  const response = await api.get("/search/global", {
    params: { q: query, ...filters },
  });
  return response.data;
}
