import request from '../../../request/api'
const {api} = request;


const ServiceTaskService = {

  async getServiceTask(query = {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`serviceTask?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async addServiceTask(payload) {
    try {
      const resp = await api.post("serviceTask", payload);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },
   async getServiceTaskById(serviceTaskId) {
    try {
      const resp = await api.get(`serviceTask/${serviceTaskId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async updateServiceTask(serviceTaskId, formData) {
    try {
      const resp = await api.put(
        `serviceTask/${serviceTaskId}`,
        formData
      );
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async getCategoryCode() {
    try {
      const resp = await api.get("maintance/categoryCode");
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getSystemCode(categoryId) {
    try {
      const resp = await api.get(`maintance/systemCode/${categoryId}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getReasonCode() {
    try {
      const resp = await api.get("/maintance/reason");
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

    async getasemblyCode(systemId) {
    try {
      const resp = await api.get(`maintance/assemblyCode/${systemId}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },
};

export default ServiceTaskService;