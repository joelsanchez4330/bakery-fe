import api from "./axios";

export interface TransactionItemPayload {
  productId: number;
  qty: number;
  priceItems: number; // Price of the item at the moment of sale
}

export interface CreateTransactionPayload {
  gmv: number;           // Gross Merchandise Value (Total Price)
  paymentMethod: string; // 'CASH', 'DEBIT', 'QRIS', etc.
  statusPayment: "PENDING" | "DONE";
  items: TransactionItemPayload[];
}

export interface TransactionResponse {
  id: number;
  gmv: number;
  paymentMethod: string;
  statusPayment: string;
  createdAt: string;
  // If your backend uses the .query.findMany with: { items: true }
  items?: any[]; 
}

export const transactionApi = {
  // 1. CREATE TRANSACTION (POST /api/transactions)
  // Logic: Creates Tx header -> Creates Tx items -> Subtracts stock if DONE
  create: async (payload: CreateTransactionPayload): Promise<TransactionResponse> => {
    const { data } = await api.post<TransactionResponse>("/transactions", payload);
    return data;
  },

  // 2. GET ALL TRANSACTIONS (GET /api/transactions)
  // Fetches history for the transaction list page
  getAll: async (): Promise<TransactionResponse[]> => {
    const { data } = await api.get<TransactionResponse[]>("/transactions");
    return data;
  }
};