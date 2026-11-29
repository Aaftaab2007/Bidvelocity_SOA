import api from "./api";

export const createPayment = async (data) => {
  const response = await api.post(
    "/api/payments",
    data
  );

  return response.data;
};

export const processPayment = async (paymentId) => {
  const response = await api.post(
    `/api/payments/${paymentId}/process`
  );

  return response.data;
};

export const getPayment = async (paymentId) => {
  const response = await api.get(
    `/api/payments/${paymentId}`
  );

  return response.data;
};

export const getPaymentByAuction = async (auctionId) => {
  const response = await api.get(
    `/api/payments/auction/${auctionId}`
  );

  return response.data;
};

export const refundPayment = async (paymentId) => {
  const response = await api.post(
    `/api/payments/${paymentId}/refund`
  );

  return response.data;
};