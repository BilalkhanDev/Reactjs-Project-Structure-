import request from '../../../request/api'
const {api} = request;


const spaceTypeService = {
  async getSpaceTypes(query = {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`common/space-type?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Space Types Fetch Failed", error);
      throw error;
    }
  },

  async addSpaceTypes(payload) {
    try {
      const resp = await api.post("common/space-type", payload);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },

  async getSpaceTypesById(losId) {
    try {
      const resp = await api.get(`common/space-type/${losId}`);
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },

  async updateSpaceTypes(spaceTypeId, formData) {
    try {
      const resp = await api.patch(
        `common/space-type/${spaceTypeId}`,
        formData
      );
      return resp.data;
    } catch (error) {
      console.error("Service Creation Failed", error);
      throw error;
    }
  },
};
export default spaceTypeService;