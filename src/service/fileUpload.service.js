// import { apiMultipart } from "../request/api";


const fileUploadService = {
   async upload(data) {
    try {
      // const response = await apiMultipart.post(`/uploads`,  data ) 
      // return response.data;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  },

};

export default fileUploadService;
