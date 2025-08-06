import request from '../../../request/api';
const { api } = request;

const serviceAreaService = {
  // Get All Service Areas
  async getAllServiceAreas(query = {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`/common/service-area?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Get All Service Areas Failed", error);
      throw error;
    }
  },

  // Create Service Area
  async createServiceArea(data) {
    try {
      const resp = await api.post(`/common/service-area`, data);
      return resp.data;
    } catch (error) {
      console.error("Create Service Area Failed", error);
      throw error;
    }
  },

  // Get Service Area by ID
  async getServiceAreaById(id) {
    try {
      const resp = await api.get(`/common/service-area/${id}`);
      return resp.data;
    } catch (error) {
      console.error("Get Service Area By ID Failed", error);
      throw error;
    }
  },

  // Update Service Area by ID
async updateServiceAreaById(id, data) {
  try {
    const resp = await api.patch(`/common/service-area/${id}`, data);
    return resp.data;
  } catch (error) {
    console.error("Update Service Area Failed", error);
    throw error;
  }
},
};

export default serviceAreaService;
