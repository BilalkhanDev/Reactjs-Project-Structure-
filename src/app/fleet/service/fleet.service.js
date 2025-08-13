import request from '../../../request/api'
const { apiMultipart ,api} = request;


const fleetService = {
  async getFleets(query = {}) {

    try {
      // name sholud be "token"
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`/fleet?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetched Failed", error);
      throw error;
    }
  },

  async getFleetsOverview(fleetId) {

    try {
      const resp = await api.get("fleet", {
        id: fleetId,
      });
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getFleetsSpecifications(fleetId) {
    try {
      const resp = await api.get(`specification/${fleetId}`, {});
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  

  async getAllServiceHistory(fleetId) {
    console.log("fleetId", fleetId);
    try {
      const resp = await api.get(`service/fleet/${fleetId}`, {});
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async addServiceHistory(payload) {
    try {
      const resp = await api.post("/service", payload);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async getServiceHistory(serviceId) {
    try {
      const resp = await apiMultipart.get(`service/${serviceId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async updateServiceHistory(serviceId, payload) {
    try {
      const resp = await api.put(`service/${serviceId}`, payload); // or PATCH if that's what your API uses
      return resp.data;
    } catch (error) {
      console.error("Service update failed", error);
      throw error;
    }
  },

  async addIssues(payload) {
    try {
      const resp = await api.post("issue", payload);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },
  async getIssues(serviceId) {
    try {
      const resp = await apiMultipart.get(`issue/service/${serviceId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async getIssuesById(issueId) {
    try {
      const resp = await apiMultipart.get(`issue/${issueId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async updateIssue(issueId,payload) {
    try {
      const resp = await api.patch(`issue/${issueId}`,payload);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async getServiceArea() {
    try {
      const resp = await api.get("common/service-area");
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },



  async getVendor() {
    try {
      const resp = await api.get("vendor", {});
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getEquipments() {
    try {
      const resp = await api.get("/common/equipment"); 
      return resp.data;
    } catch (error) {
      console.error("Failed to fetch equipment options", error);
    };
  },

//  async createFleet(payload) {
//   try {
//     const requestBody = {
//       ...payload,
//     };

//     const resp = await api.post("fleet", requestBody)

//     return resp.data;
//   } catch (error) {
//     console.error("Failed to submit form", error.response?.data || error);
//     throw error;
//   }
// },

//Fleet Information
async addFleetInfo(fleetId, payload) {

   try {
    const requestBody = {
      ...payload,
    };

    const resp = await api.put(`fleet/update/${fleetId}`, requestBody)

    return resp.data;
  } catch (error) {
    console.error("Failed to submit form", error.response?.data || error);
    throw error;
  }
},

// get Single Inspection 


async getInspectionById(id) {
  try {
    const response = await api.get(`/inspection/${id}`)
    return response.data;
  } catch (error) {
    console.error("Failed to get inspection List ", error.response?.data || error);
    throw error;
  }
},

// post the inspection form  

async inspectionSubmission(data) {
  console.log("Data",data)
  try {
    const response = await apiMultipart.post('/inspection-submission',data)
    return response.data;
  } catch (error) {
    console.error("Failed to get inspection List ", error.response?.data || error);
    throw error;
  }
},

// get all inspection data by fleetId


async getInspectionByFleetId(fleetId) {
  try {
    const response = await api.get(`/inspection-submission/all?fleetId=${fleetId}`)
    return response.data;
  } catch (error) {
    console.error("Failed to get inspection List ", error.response?.data || error);
    throw error;
  }
},

// Fleet type
  async getFleetType() {
    try { 
      const resp = await api.get('/common/type');
      return resp.data;
    } catch (error) {
      console.error("Fleet Type Fetch Failed", error);
      throw error;
    }
  },

// Fleet 
  async getAllFleetCompany() {
    try { 
      const resp = await api.get('/company');
      return resp.data;
    } catch (error) {
      console.error("Group Fetch Failed", error);
      throw error;
    }
  },

// Fuel Type
  async getFuelType() {
    try { 
      const resp = await api.get('/common/fuel-type');
      return resp.data;
    } catch (error) {
      console.error("Fuel Fetch Failed", error);
      throw error;
    }
  },

  //Add New Fleet

  async getAllFleets(query = {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`/fleet?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Get All Fleets Failed", error);
      throw error;
    }
  },

  // Create a new fleet
  async createFleet(data) {
    try {
      const resp = await api.post("/fleet", data);
      return resp.data;
    } catch (error) {
      console.error("Create Fleet Failed", error);
      throw error;
    }
  },

  // get fleet by id
  async getFleetById(id) {
    try {
      const resp = await api.get(`/fleet/${id}`);
      return resp.data;
    } catch (error) {
      console.error("Get Fleet By ID Failed", error);
      throw error;
    }
  },

  // Update fleet by Id
  async updateFleetById(id, data) {
    try {
      const resp = await api.put(`/fleet/${id}`, data);
      return resp.data;
    } catch (error) {
      console.error("Update Fleet Failed", error);
      throw error;
    }
  },

   async assignDriver(fleetId,payload) {
    try {
      const resp = await api.put(`fleet/${fleetId}`,payload);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },


}
export default fleetService;
