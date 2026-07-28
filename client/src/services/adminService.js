import api from "./api.js";

const adminService = {
  getUsers: async () => {
    const res = await api.get("/admin/users");
    return res.data;
  },
  toggleBan: async (userId) => {
    const res = await api.patch(`/admin/users/${userId}/ban`);
    return res.data;
  },
  deleteListing: async (listingId) => {
    const res = await api.delete(`/admin/listings/${listingId}`);
    return res.data;
  },
};

export default adminService;
