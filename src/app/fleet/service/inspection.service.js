import request, { apiMultipart } from '../../../request/api';
const { api } = request;

const inspectionService = {
    async getAllInspections() {
        try {
            const resp = await api.get("inspection-submission/all-aggregated", {});
            return resp.data;
        } catch (error) {
            console.error("Fleet Fetch Failed", error);
            throw error;
        }
    },
    async getInspetionList() {
        try {

            const response = await api.get('/inspection')
            return response.data;
        } catch (error) {
            console.error("Failed to get inspection List ", error.response?.data || error);
            throw error;
        }
    },

    // get inspection specfic details to render in list modal

    async getInspectionSpecficDetails() {
        try {
            const response = await api.get('/inspection/specific-detail')
            return response.data;
        } catch (error) {
            console.error("Failed to get inspection List ", error.response?.data || error);
            throw error;
        }
    },

    // get Single Inspection 


    async getInspectionById(id) {
        try {
            const response = await api.get(`/inspection/${id}`)
            return response.data;
        } catch (error) {
            console.error("Failed to get inspection List ", error.response?.data || error);
            throw error;
        }
    },

    // post the inspection form  

    async inspectionSubmission(data) {

        try {
            const response = await apiMultipart.post('/inspection-submission', data)
            return response.data;
        } catch (error) {
            console.error("Failed to get inspection List ", error.response?.data || error);
            throw error;
        }
    },

    async getInspectionSubmissionById(id) {

        try {
            const response = await api.get(`/inspection-submission/${id}`)
            return response.data;
        } catch (error) {
            console.error("Failed to get inspection List ", error.response?.data || error);
            throw error;
        }
    },


    // get all inspection data by fleetId


    async getInspectionByFleetId(fleetId) {
        try {
            const response = await api.get(`/inspection-submission/all?fleetId=${fleetId}`)
            return response.data;
        } catch (error) {
            console.error("Failed to get inspection List ", error.response?.data || error);
            throw error;
        }
    },

}

export default inspectionService;
