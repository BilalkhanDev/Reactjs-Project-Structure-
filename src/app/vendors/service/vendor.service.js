import request from '../../../request/api';
const { api } = request;

const vendorService = {
  //  Get all vendors 
  async getAllVendors(query = {}) {
    try {
      const params = new URLSearchParams(query).toString();
      const response = await api.get(`/vendor?${params}`);
      return response.data;
    } catch (error) {
      console.error("Get All Vendors Failed", error);
      throw error;
    }
  },

  // create a new vendor
  async createVendor(data) {
    try {
      const response = await api.post("/vendor", data);
      return response.data;
    } catch (error) {
      console.error("Create Vendor Failed", error);
      throw error;
    }
  },

  // update vendor by ID
  async updateVendorById(id, data) {
    try {
      const response = await api.put(`/vendor/${id}`, data);
      return response.data;
    } catch (error) {
      console.error("Update Vendor Failed", error);
      throw error;
    }
  },

  // get vendor by ID
  async getVendorById(id) {
    try {
      const response = await api.get(`/vendor/${id}`);
      return response.data;
    } catch (error) {
      console.error("Get Vendor By ID Failed", error);
      throw error;
    }
  },
};

export default vendorService;
