import request from '../../../request/api'
const {api} = request;


const losService = {

  async getLos() {
    try {
      const resp = await api.get("common/los");
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },
}
export default losService;