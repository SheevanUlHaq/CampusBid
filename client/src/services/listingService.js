import api from "./api.js";

const listingService = {
  getAll: async (params = {}) => {
    const res = await api.get("/listings", { params });
    return res.data;
  },
  getById: async (id) => {
    const res = await api.get(`/listings/${id}`);
    return res.data;
  },
  getMine: async () => {
    const res = await api.get("/listings/mine");
    return res.data;
  },
  create: async (formData) => {
    const res = await api.post("/listings", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },
  update: async (id, formData) => {
    const res = await api.put(`/listings/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },
  remove: async (id) => {
    const res = await api.delete(`/listings/${id}`);
    return res.data;
  },
  markSold: async (id, buyerId) => {
    const res = await api.patch(`/listings/${id}/sold`, { buyerId });
    return res.data;
  },
  getActiveBids: async () => {
    const res = await api.get("/listings/active-bids");
    return res.data;
  },
  getWonAuctions: async () => {
    const res = await api.get("/listings/won-auctions");
    return res.data;
  },
  getPurchased: async () => {
    const res = await api.get("/listings/purchased");
    return res.data;
  },
  buy: async (id) => {
    const res = await api.post(`/listings/${id}/buy`);
    return res.data;
  },
};

export default listingService;
