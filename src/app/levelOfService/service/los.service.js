import request from '../../../request/api'
const {api} = request;


const losService = {

  async getLos(query = {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`common/los?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

   async addLos(payload) {
    try {
      const resp = await api.post("common/los",payload);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getLosById(losId) {
    try {
      const resp = await api.get(`common/los/${losId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

    async updateLos(losId,formData) {
    try {
      const resp = await api.patch(`common/los/${losId}`,formData);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },
}
export default losService;