import api from "./api";

export async function getRevenueKPIs(filters) {
  const response = await api.get("/revenue/kpis", {
    params: filters,
  });
  return response.data;
}

export async function getRevenueTrend(filters) {
  const response = await api.get("/revenue/trend", {
    params: filters,
  });
  return response.data;
}

export async function getRevenueByState(filters) {
  const response = await api.get("/revenue/state", {
    params: filters,
  });
  return response.data;
}

export async function getPaymentDistribution(filters) {
  const response = await api.get("/revenue/payments", {
    params: filters,
  });
  return response.data;
}

export async function getRevenueByCategory(filters) {
  const response = await api.get("/revenue/category", {
    params: filters,
  });
  return response.data;
}

export async function getTopProducts(filters) {
  const response = await api.get("/revenue/top-products", {
    params: filters,
  });
  return response.data;
}

export async function getRecentTransactions(filters) {
  const response = await api.get("/revenue/recent", {
    params: filters,
  });
  return response.data;
}