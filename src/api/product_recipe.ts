import api from "./axios";

export interface ProductRecipe {
  id: number;
  ingredientId: number;
  ingredientName: string; // From the innerJoin
  ingredientUnit: string; // From the innerJoin
  qtyUsed: number;
}

export const productRecipeApi = {
  // 1. ADD INGREDIENT TO PRODUCT (POST /api/recipe)
  add: async (payload: { productId: number; ingredientId: number; qtyUsed: number }): Promise<ProductRecipe> => {
    const { data } = await api.post<ProductRecipe>("/recipe", payload);
    return data;
  },

  // 2. GET RECIPE BY PRODUCT ID (GET /api/products/:productId/recipe)
  getByProduct: async (productId: number): Promise<ProductRecipe[]> => {
    const { data } = await api.get<ProductRecipe[]>(`/products/${productId}/recipe`);
    return data;
  },

  // 3. REMOVE INGREDIENT FROM RECIPE (DELETE /api/recipe/:id)
  remove: async (id: number): Promise<{ message: string }> => {
    const { data } = await api.delete<{ message: string }>(`/recipe/${id}`);
    return data;
  },

  // 4. UPDATE QTY IN RECIPE (PUT /api/recipe/:id)
  updateQty: async (id: number, qtyUsed: number): Promise<{ message: string }> => {
    const { data } = await api.put<{ message: string }>(`/recipe/${id}`, { qtyUsed });
    return data;
  }
};