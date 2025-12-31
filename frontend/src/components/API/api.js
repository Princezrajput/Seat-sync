import axios from "axios";

const api = axios.create({
  baseURL: "https://seat-sync-production.up.railway.app",
});

export default api;
