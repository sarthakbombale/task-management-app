// src/api/axiosInstance.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:7000/api/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor — adds token if available
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — catches responses & errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      // Example: handle specific status codes
      if (status === 409) {
        // For conflict (like “User already exists”)
        console.warn("Conflict:", data);
        // Optionally show a toast/alert here or pass special error format
      } else if (status === 401) {
        // Unauthorized — maybe redirect to login
        console.warn("Unauthorized — redirecting to login");
        // window.location = "/login"; // example
      }
    }

    // Always reject so components can catch specific errors if needed
    return Promise.reject(error);
  }
);

export default axiosInstance;
