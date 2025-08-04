import request from '../../../request/api'
const { apiMultipart ,api} = request;


const fleetService = {
  async getFleets() {

    try {
      // name sholud be "token"
      const resp = await api.get("/fleet");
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

  async getAllInspections() {
    try {
      const resp = await api.get("inspection-submission/all-aggregated", {});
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
      const resp = await apiMultipart.post("/service", payload);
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

  async updateServiceHistory(serviceId, formData) {
    try {
      const resp = await apiMultipart.put(`service/${serviceId}`, formData); // or PATCH if that's what your API uses
      return resp.data;
    } catch (error) {
      console.error("Service update failed", error);
      throw error;
    }
  },

  async addIssues(payload) {
    try {
      const resp = await apiMultipart.post("issue/create", payload);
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

  async updateIssue(issueId,formData) {
    try {
      const resp = await apiMultipart.patch(`issue/${issueId}`,formData);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async getLos() {
    try {
      const resp = await api.get("common/los");
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getFundingSourec() {
    try {
      const resp = await api.get("common/fs");
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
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

  async getSpaceTypes() {
    
    try {
      const resp = await api.get("common/space-type");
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

 async createFleet(payload) {
  try {
    const requestBody = {
      ...payload,
    };

    const resp = await api.post("fleet", requestBody)

    return resp.data;
  } catch (error) {
    console.error("Failed to submit form", error.response?.data || error);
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

//Performance 
async addPerformance(fleetId, payload) {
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
},

//WheelAndTire 
async addWheelAndTire(fleetId, payload) {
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

//Fuel / oil 
async addFuelAndOil(fleetId, payload) {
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

//Fleet Information
async addFleetInfo(fleetId, payload) {
  const token = localStorage.getItem("external-api-token");

   try {
    const requestBody = {
      ...payload,
      token: token, 
    };

    const resp = await api.put(`fleet/update/${fleetId}`, requestBody)

    return resp.data;
  } catch (error) {
    console.error("Failed to submit form", error.response?.data || error);
    throw error;
  }
},
// Inspection Services


async getInspetionList() {
  try {
    const response = await api.get('/inspection')
    return response.data;
  } catch (error) {
    console.error("Failed to get inspection List ", error.response?.data || error);
    throw error;
  }
},

// get inspection specfic details to render in list modal

async getInspectionSpecficDetails() {
  try {
    const response = await api.get('/inspection/specific-detail')
    return response.data;
  } catch (error) {
    console.error("Failed to get inspection List ", error.response?.data || error);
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




}
export default fleetService;
