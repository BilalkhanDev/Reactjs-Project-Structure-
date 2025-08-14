// src/request/api.js
import axios from "axios";
import { store } from "../store";
import { setUserProfile } from "../store/slices/userSlice";


// API base URL setup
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
  const token = store.getState().user.accessToken;  // Get access token from Redux state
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
    originalRequest._retry = true;  // Mark the request as retried

    const refreshToken = store.getState().user.refreshToken;  // Get the refresh token from Redux state

    try {
      const response = await axios.post(`${baseURL}/auth/refresh-token`, {
        refreshToken,
      });

      const newAccessToken = response.data.accessToken;
      const newRefreshToken = response.data.refreshToken; // Assuming the refresh token is also returned

      // Update Redux state with new tokens
      store.dispatch(setUserProfile({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        profile: store.getState().user.profile,  // Keep the profile intact
      }));

      // Update the Authorization header with the new access token
      api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      // Retry the original request with the new access token
      return api(originalRequest);
    } catch (err) {
      // If refresh fails, clear tokens and redirect to login
      store.dispatch(setUserProfile({ accessToken: null, refreshToken: null, profile: null }));
      window.location.href = "/login";  // Redirect to login page
      return Promise.reject(err);
    }
  }

  return Promise.reject(error);
};

// Apply the response interceptor
api.interceptors.response.use((res) => res, responseInterceptor);
apiMultipart.interceptors.response.use((res) => res, responseInterceptor);

export default { api, apiMultipart };
