// src/request/api.js
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiMultipart = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Token attachment to requests
const attachToken = (config) => {
  // Get access token from localStorage first
  let token = localStorage.getItem('accessToken');


  if (token) {
    config.headers.Authorization = `Bearer ${token}`;  // Attach token to request headers
  }

  return config;
};

// Request Interceptors: Attach token to every outgoing request
api.interceptors.request.use(attachToken);
apiMultipart.interceptors.request.use(attachToken);

// Response interceptor for token refresh in case of expired token (401 error)
const responseInterceptor = async (error) => {
  const originalRequest = error.config;

  // Only attempt to refresh once per request
  if (error.response?.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;

    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      window.location.href = '/login'; // Redirect to login if no refresh token
      return Promise.reject(error);
    }

    try {
      const response = await axios.post(`${baseURL}/auth/refresh-token`, {
        refreshToken,
      });

      const newAccessToken = response.data.accessToken;
      const newRefreshToken = response.data.refreshToken;

      // Store new tokens in localStorage
      localStorage.setItem('accessToken', newAccessToken);
      localStorage.setItem('refreshToken', newRefreshToken);

      // Update the request with the new access token
      api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      // Retry the original request with the new access token
      return api(originalRequest);
    } catch (err) {
      // Clear tokens and redirect to login if refresh fails
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      window.location.href = '/login';
      return Promise.reject(err);
    }
  }

  return Promise.reject(error);
};

// Apply the response interceptor
api.interceptors.response.use((res) => res, responseInterceptor);
apiMultipart.interceptors.response.use((res) => res, responseInterceptor);

export default { api, apiMultipart };
