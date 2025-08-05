import request from '../../../request/api'
const {api} = request;


const fundingSourceService = {

    async getFundingSourec(query= {}) {
    try {
      const params = new URLSearchParams(query).toString(); 

      const resp = await api.get(`common/fs?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

   async addFundingSource(payload) {
    try {
      const resp = await api.post("common/fs",payload);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getFundingSourceById(fsId) {
    try {
      const resp = await api.get(`common/fs/${fsId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

    async updateFundingSource(fsId,formData) {
    try {
      const resp = await api.patch(`common/fs/${fsId}`,formData);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },
}
export default fundingSourceService;