import request from '../../../request/api';
const { api } = request;

const driverService = {

  async getAllDrivers(query = {}) {
    try {
      const params = new URLSearchParams(query).toString();
      const resp = await api.get(`/driver?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Get All Drivers Failed", error);
      throw error;
    }
  },
  async createDriver(data) {
    try {
      const resp = await api.post("/driver", data);
      return resp.data;
    } catch (error) {
      console.error("Create Driver Failed", error);
      throw error;
    }
  },


// Get Driver by ID
  async getDriverById(id) {
    try {
      const resp = await api.get(`/driver/${id}`);
      return resp.data;
    } catch (error) {
      console.error("Get Driver By ID Failed", error);
      throw error;
    }
  },

  // Update Driver by ID
  async updateDriverById(id, data) {
    try {
      const resp = await api.put(`/driver/${id}`, data);
      return resp.data;
    } catch (error) {
      console.error("Update Driver Failed", error);
      throw error;
    }
  },

  // Get Drivers by Fleet ID
  async getDriversByFleet(fleetId) {
    try {
      const resp = await api.get(`/driver/fleet/${fleetId}`);
      return resp.data;
    } catch (error) {
      console.error("Get Drivers By Fleet Failed", error);
      throw error;
    }
  },
};

export default driverService;
