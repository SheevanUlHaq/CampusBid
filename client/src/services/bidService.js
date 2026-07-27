import api from "./api.js";

const bidService = {
  placeBid: async (listingId, amount) => {
    const res = await api.post(`/listings/${listingId}/bids`, { amount });
    return res.data;
  },
  getHistory: async (listingId) => {
    const res = await api.get(`/listings/${listingId}/bids`);
    return res.data;
  },
};

export default bidService;
