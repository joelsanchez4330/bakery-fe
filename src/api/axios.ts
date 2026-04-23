import axios from "axios";

// Create instance
const api = axios.create({
  // Use .env.local in Vite (VITE_API_URL=http://localhost:5000/api)
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR: Automatically add Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR: Handle 401 (Expired Token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginPage = window.location.pathname.includes("/login");

    if (error.response?.status === 401 && !isLoginPage) {
      // ONLY boot to login if the user was trying to access a protected page
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    
    // Always return the error so the 'catch' block in your pages can use it
    return Promise.reject(error);
  }
);

export default api;