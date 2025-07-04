import api from "../../request/api";

const authService = {
    async Sos(token) {
        try {
        const response = await api.post("/auth/token", token);
        const { accessToken, refreshToken } = response.data;   
        

        localStorage.setItem("auth-token", accessToken);
        localStorage.setItem("refresh-token", refreshToken)
        localStorage.setItem("external-api-token", token)  
        
        return response.data;
        } catch (error) {
            console.error("Login failed:", error);
            throw error;
        }       
    }
}
export default authService;