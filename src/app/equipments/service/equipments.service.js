import request from '../../../request/api';
const { api } = request;

const equipmentService = {
  // Get All Equipments
  async getAllEquipments(limit = 10, page = 1) {
    try {
      const resp = await api.get(`/common/equipment?limit=${limit}&page=${page}`);
      return resp.data;
    } catch (error) {
      console.error("Get All Equipments Failed", error);
      throw error;
    }
  },

  // Create Equipments
  async createEquipment(data) {
    try {
      const resp = await api.post(`/common/equipment`, data);
      return resp.data;
    } catch (error) {
      console.error("Create Equipment Failed", error);
      throw error;
    }
  },

  // Get Equipment by ID
  async getEquipmentById(id) {
    try {
      const resp = await api.get(`/common/equipment/${id}`);
      return resp.data;
    } catch (error) {
      console.error("Get Equipment By ID Failed", error);
      throw error;
    }
  },

  // Update Equipment by ID
async updateEquipmentById(id, data) {
  try {
    const resp = await api.patch(`/common/equipment/${id}`, data);
    return resp.data;
  } catch (error) {
    console.error("Update Equipment Failed", error);
    throw error;
  }
},
};

export default equipmentService;
