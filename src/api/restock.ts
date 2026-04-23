import api from "./axios";

export interface RestockHistory {
  id: number;
  type: 'INGREDIENT' | 'OPERATIONAL';
  qtyBought: number;
  totalCost: number;
  date: string;
  // Add these optional fields so the frontend "sees" them
  ingredientName?: string;
  ingredientUnit?: string;
  operationalName?: string;
  operationalUnit?: string;
}

export interface CreateRestockPayload {
  type: 'INGREDIENT' | 'OPERATIONAL';
  ingredientId?: number;    // Optional: filled if type is INGREDIENT
  operationalId?: number;   // Optional: filled if type is OPERATIONAL
  qtyBought: number;
  totalCost: number;
}

export const restockApi = {
  // 1. EXECUTE RESTOCK (POST /api/restock)
  create: async (payload: CreateRestockPayload): Promise<{ message: string }> => {
    const { data } = await api.post<{ message: string }>("/restock", payload);
    return data;
  },

  // 2. GET RESTOCK HISTORY (GET /api/restock/history)
  getHistory: async (): Promise<RestockHistory[]> => {
    const { data } = await api.get<RestockHistory[]>("/restock/history");
    return data;
  }
};