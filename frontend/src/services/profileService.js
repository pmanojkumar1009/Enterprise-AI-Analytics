import api from "./api";

export async function getProfile() {
  const response = await api.get("/profile/");
  return response.data;
}

export async function updateProfile(data) {
  const response = await api.put("/profile/", data);
  return response.data;
}

export async function changePassword(data) {
  const response = await api.put("/profile/change-password", data);
  return response.data;
}