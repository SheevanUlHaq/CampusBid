import api from "./api.js";

const reportService = {
  create: async (listingId, reason, details) => {
    const res = await api.post("/reports", { listingId, reason, details });
    return res.data;
  },
  getAll: async () => {
    const res = await api.get("/reports");
    return res.data;
  },
  markReviewed: async (id) => {
    const res = await api.patch(`/reports/${id}/review`);
    return res.data;
  },
};

export default reportService;
