import api from './api';

export const ordersService = {

  async getMyOrders(params = {}) {
    try {
      const response = await api.get('/orders/my-orders', {
        params,
      });

      return response.data?.orders || [];
    } catch (error) {
      console.error('Failed to get orders:', error);
      throw error;
    }
  },

  async getOrder(id) {
    try {
      const response = await api.get(`/orders/${id}`);
      return response.data;
    } catch (error) {
      console.error('Failed to get order:', error);
      throw error;
    }
  },

  async cancelOrder(id) {
    const response = await api.post(`/orders/${id}/cancel`);
    return response.data;
  },


  async getSellerEarnings() {
    try {
      const response = await api.get('/orders/earnings');
      return response.data;
    } catch (error) {
      console.error('Failed to get earnings:', error);

      return {
        total_sales: 0,
        total_earnings: 0,
        total_customers: 0,
        average_order_value: 0,
      };
    }
  },

  async getMySales(params = {}) {
    try {
      const response = await api.get('/orders/seller-orders', {
        params,
      });

      return response.data;
    } catch (error) {
      console.error('Failed to get sales:', error);

      return {
        orders: [],
        total: 0,
        page: 1,
        limit: 10,
        total_pages: 1,
      };
    }
  },

  async updateOrderStatus(orderId, status) {
    const response = await api.put(
      `/orders/${orderId}/status`,
      { status }
    );

    return response.data;
  },

};
