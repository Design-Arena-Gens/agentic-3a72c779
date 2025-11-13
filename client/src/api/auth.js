import http from "./http.js";

export const loginRequest = (data) => http.post("/auth/login", data);

export const signupRequest = (data) => http.post("/auth/signup", data);

export const updateProfileRequest = (data) =>
  http.put("/user/profile", data);

export const fetchProfileRequest = () => http.get("/user/profile");
