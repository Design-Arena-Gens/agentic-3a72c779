import http from "./http.js";

export const askChatbot = (message) => http.post("/chatbot/ask", { message });
