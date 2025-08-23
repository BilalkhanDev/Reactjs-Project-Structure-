import request from '../../../request/api';
const { api } = request;

const roleService = {
  // Get all roles
  async getAllRoles(query = {}) {
    try {
      const params = new URLSearchParams(query).toString();
      const response = await api.get(`/role?${params}`);
      return response.data;
    } catch (error) {
      console.error("Get All roles Failed", error);
      throw error;
    }
  },

  // Create a new role
  async createRole(data) {
    try {
      const response = await api.post("/role", data);
      return response.data;
    } catch (error) {
      console.error("Create role Failed", error);
      throw error;
    }
  },

  // Get role by ID
  async getRoleById(id) {
    try {
      const response = await api.get(`/role/${id}`);
      return response.data;
    } catch (error) {
      console.error("Get Role By ID Failed", error);
      throw error;
    }
  },

  // Update role by ID
  async updateRoleById(id, data) {
    try {
      const response = await api.put(`/role/${id}`, data);
      return response.data;
    } catch (error) {
      console.error("Update Role Failed", error);
      throw error;
    }
  },
};

export default roleService;
