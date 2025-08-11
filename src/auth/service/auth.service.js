import {api}from "../../request/api";

const authService = {
   async login(data) {
    try {
      const response = await api.post(`/auth/login`,  data ) 
      return response.data;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  },
  async Sos(token) {
    try {
      const response = await api.post(`/auth/token`, { token }) 
      return response.data;
    } catch (error) {
      console.error("SOS Login failed:", error);
      throw error;
    }
  },
  async me() {
    try {
      const response = await api.get('/auth/me');
      return response;
    } catch (error) {
      console.error("Failed to fetch current user:", error);
    }
  }
};

export default authService;
