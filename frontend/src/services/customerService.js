import api from "./api";

export async function getCustomerKPIs(filters) {
  const response = await api.get("/customers/kpis", {
    params: filters,
  });

  return response.data;
}

export async function getCustomerGrowth(filters) {
  const response = await api.get("/customers/growth", {
    params: filters,
  });

  return response.data;
}

export async function getCustomersByState(filters) {
  const response = await api.get("/customers/state", {
    params: filters,
  });

  return response.data;
}

export async function getTopCustomerCities(filters) {
  const response = await api.get("/customers/cities", {
    params: filters,
  });

  return response.data;
}

export async function getTopCustomers(filters) {
  const response = await api.get("/customers/top", {
    params: filters,
  });

  return response.data;
}

export async function getRecentCustomerTransactions(filters) {
  const response = await api.get("/customers/recent", {
    params: filters,
  });

  return response.data;
}