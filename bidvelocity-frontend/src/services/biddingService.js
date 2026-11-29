import api from "./api";

export const placeBid = async (data) => {
  const response = await api.post("/api/bids", data);
  return response.data;
};

export const getCurrentBid = async (auctionId) => {
  const response = await api.get(
    `/api/bids/auction/${auctionId}/current`
  );
  return response.data;
};

export const getBidHistory = async (auctionId) => {
  const response = await api.get(
    `/api/bids/auction/${auctionId}/history`
  );
  return response.data;
};

export const getWinner = async (auctionId) => {
  const response = await api.get(
    `/api/bids/auction/${auctionId}/winner`
  );
  return response.data;
};