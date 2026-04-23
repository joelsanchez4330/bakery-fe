import api from "./axios";

/**
 * Interface matching your Backend Controller's stats object.
 * This makes your React components type-safe!
 */
export interface TopProduct {
  name: string;
  totalSold: number;
}

export interface LowStockItem {
  id: number;
  name: string;
  currentQty: number;
  unit: string;
}

export interface DashboardStats {
  revenue: number;
  orderCount: number;
  averageOrderValue: number;
  lowStockCount: number;
  inventoryValue: number;
  ingredientCogs: number;
  operationalCogs: number;
  grossProfit: number;
  marginPercentage: number;
  topProducts: TopProduct[];
  lowStockItems: LowStockItem[];
}

export const dashboardService = {
  /**
   * GET /api/dashboard
   * Fetches all 10 metrics calculated in the controller
   */
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get<DashboardStats>("/dashboard");
    return response.data;
  },
};