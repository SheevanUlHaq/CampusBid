import api from "./api.js";

const chatService = {
  getOrCreateForListing: async (listingId) => {
    const res = await api.get(`/conversations/listing/${listingId}`);
    return res.data;
  },
  getMyConversations: async () => {
    const res = await api.get("/conversations");
    return res.data;
  },
  getMessages: async (conversationId) => {
    const res = await api.get(`/conversations/${conversationId}/messages`);
    return res.data;
  },
  sendMessage: async (conversationId, text) => {
    const res = await api.post(`/conversations/${conversationId}/messages`, {
      text,
    });
    return res.data;
  },
};

export default chatService;
