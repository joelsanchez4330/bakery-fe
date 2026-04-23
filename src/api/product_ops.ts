import api from "./axios";

export interface ProductOp {
  id: number;
  productId: number;
  operationalId: number;
  usageAmount: number; // e.g., 0.5 (meaning 0.5 units of Gas used for this item)
  opName?: string;     // Virtual field usually joined from the backend
  opUnit?: string;     // Virtual field usually joined from the backend
}

export const productOpsApi = {
  // --- READ ---
  // Get all utility/ops costs linked to a specific product
  getByProduct: async (productId: number): Promise<ProductOp[]> => {
    const { data } = await api.get<ProductOp[]>(`/products/${productId}/ops`);
    return data;
  },

  // --- CREATE ---
  // Link a utility cost to a product
  add: async (payload: Omit<ProductOp, "id">): Promise<ProductOp> => {
    const { data } = await api.post<ProductOp>("/product-ops", payload);
    return data;
  },

  // --- UPDATE ---
  // Update the usage amount (e.g., if the oven became more efficient)
  update: async (id: number, usageAmount: number): Promise<{ message: string }> => {
    const { data } = await api.put<{ message: string }>(`/product-ops/${id}`, { usageAmount });
    return data;
  },

  // --- DELETE ---
  // Unlink a utility cost from a product
  remove: async (id: number): Promise<{ message: string }> => {
    const { data } = await api.delete<{ message: string }>(`/product-ops/${id}`);
    return data;
  }
};