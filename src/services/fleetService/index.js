import api from "../../request/api";


const FleetService = {
  async getFleets() {
    const token = localStorage.getItem("external-api-token");

    try {
      // name sholud be "token"
      const resp = await api.post("/fleet/all", { token });
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetched Failed", error);
      throw error;
    }
  },

async getFleetsOverview(fleetId) {
  const token = localStorage.getItem("external-api-token");

  try {
    const resp = await api.post("fleet/get-specific", {
      token,
      id:fleetId
    });
    return resp.data;
  } catch (error) {
    console.error("Fleet Fetch Failed", error);
    throw error;
  }
},

async getFleetsSpecifications(fleetId) {
  try {
    const resp = await api.get(`specification/${fleetId}`, {
    });
    return resp.data;
  } catch (error) {
    console.error("Fleet Fetch Failed", error);
    throw error;
  }
},

async getAllInspections() {
  try {
    const resp = await api.get("inspection", {
    });
    return resp.data;
  } catch (error) {
    console.error("Fleet Fetch Failed", error);
    throw error;
  }
},

async getAllServiceHistory(fleetId) {
  console.log("fleetId",fleetId)
  try {
    const resp = await api.get(`service/fleet/${fleetId}`, {
    });
    return resp.data;
  } catch (error) {
    console.error("Fleet Fetch Failed", error);
    throw error;
  }
},

async getLOSOptions() {
  const token = localStorage.getItem("external-api-token");

  try {
    const resp = await api.post("/common/los", { token });
    return resp.data;
  } catch (error) {
    console.error("Failed to fetch Level of Service options", error);
    throw error;
  }
},

async getServiceAreas(){
  const token = localStorage.getItem("external-api-token");

  try {
    const resp = await api.post("/common/serviceArea", { token });
    return resp.data;
  }catch (error){
    console.error("Failed to fetch Service Area", error);
    throw error;
  }
},

async getFundingSources() {
  const token = localStorage.getItem("external-api-token");

  try {
    const resp = await api.post("/common/fs", { token });
    return resp.data; 
  } catch (error) {
    console.error("Failed to fetch funding sources", error);
    throw error;
  }
},

async getSpaceTypes() {
  const token = localStorage.getItem("external-api-token");

  try {
    const resp = await api.post("/common/spaceTypes", { token }); 
    return resp.data; 
  } catch (error) {
    console.error("Failed to fetch space types", error);
    throw error;
  }
},

async getEquipments() {
  const token = localStorage.getItem("external-api-token");

  try {
    const resp = await api.post("/common/equipment", { token }); 
    return resp.data;
  } catch (error) {
    console.error("Failed to fetch equipment options", error);
};
},

async addServiceHistory(payload) {
  try {
    const resp = await api.post("service", payload); // change to POST and pass data
    return resp.data;
  } catch (error) {
    console.error("Service Creation Failed", error);
    throw error;
  }
},

//Weight 
async addWeight(fleetId, payload) {
  const token = localStorage.getItem("external-api-token");

  try {
    const response = await api.put(`/specification/${fleetId}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Failed to submit form", error.response?.data || error);
    throw error;
  }
},

//Transmission 
async addTransmission(fleetId, payload) {
  const token = localStorage.getItem("external-api-token");

  try {
    const response = await api.put(`/specification/${fleetId}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Failed to submit form", error.response?.data || error);
    throw error;
  }
},

//Engine 
async addEngine(fleetId, payload) {
  const token = localStorage.getItem("external-api-token");

  try {
    const response = await api.put(`/specification/${fleetId}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Failed to submit form", error.response?.data || error);
    throw error;
  }
}


}
export default FleetService;
