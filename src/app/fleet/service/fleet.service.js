import request from '../../../request/api'
const { apiMultipart ,api} = request;


const fleetService = {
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
      const resp = await api.get("inspection", {});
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
    const token = localStorage.getItem("external-api-token");
    try {
      const resp = await api.post("common/los", { token });
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getFundingSourec() {
    const token = localStorage.getItem("external-api-token");
    try {
      const resp = await api.post("common/fs", { token });
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getServiceArea() {
    const token = localStorage.getItem("external-api-token");
    try {
      const resp = await api.post("common/serviceArea", { token });
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getSpaceTypes() {
    const token = localStorage.getItem("external-api-token");
    try {
      const resp = await api.post("common/spaceTypes", { token });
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
    const token = localStorage.getItem("external-api-token");
    try {
      const resp = await api.post("/common/equipment", { token }); 
      return resp.data;
    } catch (error) {
      console.error("Failed to fetch equipment options", error);
    };
  },

 async createFleet(payload) {
  const token = localStorage.getItem("external-api-token");

  try {
    const requestBody = {
      ...payload,
      token: token, 
    };

    const resp = await api.post("fleet/create", requestBody)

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

// Create Driver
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

// Get All Drivers
async getAllDrivers() {
  const token = localStorage.getItem("external-api-token");
  try {
    const resp = await api.post("/driver", { token });
    return resp.data;
  } catch (error) {
    console.error("Get All Drivers Failed", error);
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
export default fleetService;
