// request/api.js
import axios from "axios";
// API 
const baseURL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiMultipart = axios.create({
  baseURL,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

// Token attachment to requests
const attachToken = (config) => {
  const token = localStorage.getItem("auth-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// Request Interceptors
api.interceptors.request.use(attachToken);
apiMultipart.interceptors.request.use(attachToken);

// Response interceptor for token refresh
const responseInterceptor = async (error) => {
  const originalRequest = error.config;

  if (error.response?.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;

    const refreshToken = localStorage.getItem("refresh-token");

    try {
      const response = await axios.post(`${baseURL}/auth/refresh-token`, {
        refreshToken,
      });

      const newAccessToken = response.data.accessToken;
      localStorage.setItem("auth-token", newAccessToken);
      api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      return api(originalRequest);
    } catch (err) {
      localStorage.removeItem("auth-token");
      localStorage.removeItem("refresh-token");
      window.location.href = "/login"; 
      return Promise.reject(err);
    }
  }

  return Promise.reject(error);
};

api.interceptors.response.use((res) => res, responseInterceptor);
apiMultipart.interceptors.response.use((res) => res, responseInterceptor);

export default { api, apiMultipart };
