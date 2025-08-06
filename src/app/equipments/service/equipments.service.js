import request from '../../../request/api';
const { api } = request;

const equipmentService = {
  // Get All Equipments
  async getAllEquipments(query= {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`/common/equipment?${params}`);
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
