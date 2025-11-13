import http from "./http.js";

export const fetchFeaturedFoods = () => http.get("/foods/featured");

export const fetchRemedyOfTheDay = () => http.get("/foods/remedy-of-the-day");

export const fetchDiseaseRecommendations = (disease) =>
  http.get("/foods/recommendations", { params: { disease } });
