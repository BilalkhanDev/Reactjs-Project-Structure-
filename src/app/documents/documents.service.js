import request from '../../request/api'
const {api} = request;


const documentsService = {

  async getAllDocuments(query = {}) {
    try {
      const params = new URLSearchParams(query).toString(); 
      const resp = await api.get(`uploads?${params}`);
      return resp.data;
    } catch (error) {
      console.error("Fleet Fetch Failed", error);
      throw error;
    }
  },
}
export default documentsService;