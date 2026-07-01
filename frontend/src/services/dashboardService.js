import api from "./api";

export async function getAIInsights(filters) {
  const response = await api.get("/dashboard/insights", {
    params: filters,
  });
  return response.data;
}

export async function getDashboardKPIs(filters) {
  const response = await api.get("/dashboard/kpis", {
    params: filters,
  });
  return response.data;
}

export async function getRecentOrders(filters) {
  const response = await api.get("/dashboard/recent-orders", {
    params: filters,
  });
  return response.data;
}

export async function getStates(filters) {
  const response = await api.get("/dashboard/states", {
    params: filters,
  });
  return response.data;
}

export async function getCategories(filters) {
  const response = await api.get("/dashboard/categories", {
    params: filters,
  });
  return response.data;
}

export async function getCountries(filters) {
  const response = await api.get("/dashboard/countries", {
    params: filters,
  });
  return response.data;
}


