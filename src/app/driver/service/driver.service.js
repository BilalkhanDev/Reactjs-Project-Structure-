import request from '../../../request/api'
const {api} = request;

 const driverService = {

    async getAllDrivers() {
    try {
      const resp = await api.get("driver", {});
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },
 }

 export default driverService