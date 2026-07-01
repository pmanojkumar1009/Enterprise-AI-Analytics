import api from "./api";

// Register User
export async function registerUser(userData) {
  const response = await api.post("/auth/register", userData);
  return response.data;
}

// Login User
export async function loginUser(credentials) {
  const response = await api.post("/auth/login", credentials);
  return response.data;
}

// Get Current User
export async function getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data;
}