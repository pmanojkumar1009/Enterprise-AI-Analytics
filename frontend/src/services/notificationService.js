import api from "./api";

export async function fetchNotifications() {
  const response = await api.get("/notifications");
  return response.data;
}

export async function markAllNotificationsRead() {
  const response = await api.post("/notifications/read-all");
  return response.data;
}

export async function markNotificationRead(id) {
  const response = await api.post(`/notifications/read/${id}`);
  return response.data;
}
