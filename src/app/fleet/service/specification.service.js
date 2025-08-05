import request from '../../../request/api';
const { api } = request;

const specificationService = {
  async updateSpecification(fleetId, payload) {
    try {
      console.log("Submitting payload to /specification:", {
        fleetId,
        payload,
      });
      const response = await api.put(`/specification/${fleetId}`, payload);
      console.log(response)
      return response?.results;
    } catch (error) {
      console.error("Failed to submit form", error.response?.data || error);
      throw error;
    }
  },
};

export default specificationService;
