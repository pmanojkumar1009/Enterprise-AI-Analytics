import api from "./api";

export async function getTopCategories(filters) {
  const response = await api.get("/product/categories", {
    params: filters,
  });
  return response.data;
}

export async function getProductKPIs(filters) {
  const response = await api.get("/product/kpis", {
    params: filters,
  });
  return response.data;
}

export async function getTopProducts(filters) {
  const response = await api.get("/product/top", {
    params: filters,
  });
  return response.data;
}

export async function getProductRevenue(filters) {
  const response = await api.get("/product/revenue", {
    params: filters,
  });
  return response.data;
}

export async function getBrandAnalytics(filters) {
  const response = await api.get("/product/brands", {
    params: filters,
  });
  return response.data;
}

export async function getCategoryAnalytics(filters) {
  const response = await api.get("/product/category-analytics", {
    params: filters,
  });
  return response.data;
}

export async function getProductInsights(filters) {
  const response = await api.get("/product/insights", {
    params: filters,
  });
  return response.data;
}
