import api from "./api";

// Get System Settings
export async function getSettings() {
  const response = await api.get("/settings");
  return response.data;
}

// Update System Settings
export async function updateSettings(data) {
  const response = await api.put("/settings", data);
  return response.data;
}