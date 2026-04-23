import api from "./axios";

export interface Ingredient {
  id: number;
  name: string;
  unit: string;      // e.g., 'grams', 'ml', 'pcs'
  currentQty: number;
  buyingPrice: number;
  updatedAt?: string;
}

export interface RestockPayload {
  ingredientId: number;
  qtyBought: number;
  totalCost: number;
}

export const ingredientService = {
  // --- CRUD: READ ---
  getAll: async (): Promise<Ingredient[]> => {
    const response = await api.get<Ingredient[]>("/ingredients");
    return response.data;
  },

  // --- CRUD: CREATE ---
  create: async (data: any) => {
    // 1. Log here to see if the data reaches the service
    console.log("SERVICE SENDING TO AXIOS:", data); 

    // 2. Make sure 'data' is passed directly as the second argument
    const response = await api.post("/ingredients", data);
    return response.data;
  },

  // --- CRUD: UPDATE ---
  update: async (id: number, data: any) => {
    // Make sure 'data' is passed here too
    const response = await api.put(`/ingredients/${id}`, data);
    return response.data;
  },

  // --- CRUD: DELETE ---
  delete: async (id: number) => {
    const response = await api.delete(`/ingredients/${id}`);
    return response.data;
  }
};