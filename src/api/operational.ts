import api from "./axios";

export interface Operational {
  id: number;
  name: string;  // e.g., 'Gas', 'Electricity'
  price: number; // Cost per unit
  unit: string;  // e.g., 'kg', 'kWh'
}

export const operationalApi = {
  // --- READ ---
  getAll: async (): Promise<Operational[]> => {
    const { data } = await api.get<Operational[]>("/operational");
    return data;
  },

  // --- CREATE ---
  create: async (payload: Omit<Operational, "id">): Promise<Operational> => {
    const { data } = await api.post<Operational>("/operational", payload);
    return data;
  },

  // --- UPDATE ---
  update: async (id: number, payload: Partial<Operational>): Promise<{ message: string }> => {
    const { data } = await api.put<{ message: string }>(`/operational/${id}`, payload);
    return data;
  },

  // --- DELETE ---
  delete: async (id: number): Promise<{ message: string }> => {
    const { data } = await api.delete<{ message: string }>(`/operational/${id}`);
    return data;
  }
};