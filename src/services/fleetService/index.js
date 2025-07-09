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

};
export default FleetService;
