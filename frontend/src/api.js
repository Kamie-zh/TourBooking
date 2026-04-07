import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem("adminToken");
  if (adminToken) config.headers["x-admin-token"] = adminToken;

  const userToken = localStorage.getItem("userToken");
  if (userToken) config.headers["authorization"] = `Bearer ${userToken}`;

  return config;
});

export default API;
