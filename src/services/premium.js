import api from "./api";

export const premiumService = {
  async getPlans() {
    const response = await api.get("/premium/plans");
    return response.data;
  },

  async getMySubscription() {
    const response = await api.get("/premium/my-subscription");
    return response.data;
  },

  async getPublicSellers() {
    const response = await api.get("/premium/public-sellers");
    return response.data;
  },

  async getBoostStats() {
    const response = await api.get("/premium/boost-stats");
    return response.data;
  },

  async initializePayment(plan, amount, email) {
    const response = await api.post("/payments/initialize-premium", {
      plan,
      amount,
      email,
    });

    return response.data;
  },

  async purchasePremium(plan, paymentReference) {
    const response = await api.post("/premium/purchase", {
      plan,
      payment_reference: paymentReference,
    });

    return response.data;
  },

  async cancelSubscription() {
    const response = await api.post("/premium/cancel");
    return response.data;
  },

  async getBoostedProducts(params = {}) {
    const response = await api.get("/premium/api/boosted-ads", {
      params,
    });

    return response.data;
  },

  // Ad click statistics are not collected.
  async trackAdClick() {
    return null;
  },


  async getPremiumFeatures() {
    const response = await api.get("/premium/features");
    return response.data;
  },


  async boostProduct(productId) {
    const response = await api.post(
      `/premium/boost/${productId}`
    );

    return response.data;
  },

  async unboostProduct(productId) {
    const response = await api.delete(
      `/premium/unboost/${productId}`
    );

    return response.data;
  },

  async getMyBoostedProducts() {
    const response = await api.get(
      "/premium/my-boosted-products"
    );

    return response.data;
  },
};
