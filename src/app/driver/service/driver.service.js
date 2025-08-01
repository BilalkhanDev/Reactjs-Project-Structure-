import request from '../../../request/api'
const {api} = request;

 const driverService = {

    async getAllDrivers() {
    try {
      const resp = await api.get("driver", {});
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },
  async createDriver(data) {
  const token = localStorage.getItem("external-api-token");
  try {
    const resp = await api.post("/driver", { ...data, token });
    return resp.data;
  } catch (error) {
    console.error("Create Driver Failed", error);
    throw error;
  }
},


// Get Driver by ID
async getDriverById(id) {
  const token = localStorage.getItem("external-api-token");
  try {
    const resp = await api.post(`/driver/${id}`, { token });
    return resp.data;
  } catch (error) {
    console.error("Get Driver By ID Failed", error);
    throw error;
  }
},

// Update Driver by ID
async updateDriverById(id, data) {
  const token = localStorage.getItem("external-api-token");
  try {
    const resp = await api.put(`/driver/${id}`, { ...data, token });
    return resp.data;
  } catch (error) {
    console.error("Update Driver Failed", error);
    throw error;
  }
},

// Get Drivers by Fleet ID
async getDriversByFleet(fleetId) {
  const token = localStorage.getItem("external-api-token");
  try {
    const resp = await api.post(`/driver/fleet/${fleetId}`, { token });
    return resp.data;
  } catch (error) {
    console.error("Get Drivers By Fleet Failed", error);
    throw error;
  }
},
 }

 export default driverService