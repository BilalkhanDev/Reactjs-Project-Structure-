import {api} from "../../request/api";

const authService = {

  async Sos(token) {
    try {
      const response = await api.post(`/auth/token`, { token }) 
      return response.data;
    } catch (error) {
      console.error("SOS Login failed:", error);
      throw error;
    }
  },

};

export default authService;
