import api from "./api";

export async function getOrderStatusAnalysis(filters) {
  const response = await api.get("/sales-performance/order-status", {
    params: filters,
  });
  return response.data;
}

export async function getCountryAnalysis(filters) {
  const response = await api.get("/sales-performance/country", {
    params: filters,
  });
  return response.data;
}

export async function getStateAnalysis(filters) {
  const response = await api.get("/sales-performance/state", {
    params: filters,
  });
  return response.data;
}

export async function getBrandAnalysis(filters) {
  const response = await api.get("/sales-performance/brand", {
    params: filters,
  });
  return response.data;
}

export async function getSellerAnalysis(filters) {
  const response = await api.get("/sales-performance/seller", {
    params: filters,
  });
  return response.data;
}

export async function getShippingAnalysis(filters) {
  const response = await api.get("/sales-performance/shipping", {
    params: filters,
  });
  return response.data;
}

export async function getDiscountAnalysis(filters) {
  const response = await api.get("/sales-performance/discount", {
    params: filters,
  });
  return response.data;
}

export async function getTaxAnalysis(filters) {
  const response = await api.get("/sales-performance/tax", {
    params: filters,
  });
  return response.data;
}

export async function getSalesPerformanceInsights(filters) {
  const response = await api.get("/sales-performance/insights", {
    params: filters,
  });
  return response.data;
}
