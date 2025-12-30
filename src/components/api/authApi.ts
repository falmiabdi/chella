import api from "../../services/api";

export const authApi = {
  // Register user with optional referral code
  register: async (userData: {
    fullName: string;
    username: string;
    password: string;
    refferedBy?: string;
  }) => {
    const response = await api.post("/users/register", userData);
    return response.data;
  },

  // Login user
  login: async (credentials: { username: string; password: string }) => {
    const response = await api.post("/users/login", credentials);
    return response.data;
  },

  // Validate token (if your backend has this endpoint)
  validateToken: async () => {
    const response = await api.get("/users/validate-token");
    return response.data;
  },
};
