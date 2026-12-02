import { axiosInstance } from "@/lib/axiosInstance";
import { API_ROUTES } from "@/constants/api";
import type { PaymentMethod } from "@/types/order.types";

export const orderService = {
  create: async (payload: {
    addressId: string;
    paymentMethod: PaymentMethod;
    notes?: string;
  }) => {
    const response = await axiosInstance.post(API_ROUTES.ORDERS, payload);
    return response?.data;
  },

  list: async () => {
    const response = await axiosInstance.get(API_ROUTES.ORDERS);
    return response?.data;
  },

  getById: async (id: string) => {
    const response = await axiosInstance.get(API_ROUTES.ORDER_DETAIL(id));
    return response?.data;
  },
};
export default orderService;
