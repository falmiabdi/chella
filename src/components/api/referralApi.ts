import api from "../../services/api";

export const referralApi = {
  // Get my referrer
  getMyReferrer: async () => {
    const response = await api.get("/referrals/my-referrer");
    return response.data;
  },

  // Get my referred users
  getMyReferredUsers: async () => {
    const response = await api.get("/referrals/my-referred-users");
    return response.data;
  },
};
