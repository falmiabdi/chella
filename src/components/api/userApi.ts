import api from "../../services/api";

export const userApi = {
  // Get user profile
  getProfile: async (userId: string) => {
    const response = await api.get(`/users/get-profile/${userId}`);
    return response.data;
  },

  // Get all users
  getAllUsers: async () => {
    const response = await api.get("/users/all");
    return response.data;
  },

  // Update user
  updateUser: async (userId: string, userData: any) => {
    const response = await api.patch(`/users/update-user/${userId}`, userData);
    return response.data;
  },

  // Get my referral code
  getMyReferralCode: async () => {
    const response = await api.get("/users/get-myreferral-code");
    return response.data;
  },
};
