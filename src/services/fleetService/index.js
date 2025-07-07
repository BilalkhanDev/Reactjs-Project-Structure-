import api from "../../request/api";
import externalApi from "../../request/externalApi";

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

  // get fleet by id from external Server 1
  async getFleetById(id) {
    try {
      const resp = await externalApi.get(`/fleet/${id}`);
      return resp.data;
    } catch (error) {
      console.error("Single Fleet  Failed", error);
      throw error;
    }
  },
  async getFleetSpec(fleetId) {
    const token = localStorage.getItem("external-api-token");
    const resp = await api.post("/fleet/spec", { fleetId, token });
    return resp;
  },
};
export default FleetService;
