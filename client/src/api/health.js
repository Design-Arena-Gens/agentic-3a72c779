import http from "./http.js";

export const fetchDashboardMetrics = () => http.get("/health/metrics");

export const logDailyStats = (payload) =>
  http.post("/health/logs", payload);
