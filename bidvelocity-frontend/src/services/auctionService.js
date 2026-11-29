import api from "./api";

export const getAuctions = async () => {
  const response = await api.get("/api/auctions");
  return response.data;
};

export const getActiveAuctions = async () => {
  const response = await api.get("/api/auctions/active");
  return response.data;
};

export const getAuction = async (id) => {
  const response = await api.get(`/api/auctions/${id}`);
  return response.data;
};

export const getSellerAuctions = async (sellerId) => {
  const response = await api.get(`/api/auctions/seller/${sellerId}`);
  return response.data;
};

export const createAuction = async (data) => {
  const response = await api.post("/api/auctions", data);
  return response.data;
};

export const updateAuction = async (id, data) => {
  const response = await api.put(`/api/auctions/${id}`, data);
  return response.data;
};

export const activateAuction = async (id) => {
  const response = await api.put(`/api/auctions/${id}/activate`);
  return response.data;
};

export const closeAuction = async (id) => {
  const response = await api.put(`/api/auctions/${id}/close`);
  return response.data;
};

export const cancelAuction = async (id) => {
  const response = await api.put(`/api/auctions/${id}/cancel`);
  return response.data;
};