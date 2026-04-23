import api from "./axios";

export interface Product {
  id: number;
  name: string;
  title: string; 
  category: string;
  sellingPrice: number; // Matches your backend 'sellingPrice'
}

export interface ProductRecipe {
  id: number;
  productId: number;
  ingredientId: number;
  qtyUsed: number;
  ingredientName?: string;
  ingredientUnit?: string;
}

export interface ProductOp {
  id: number;
  productId: number;
  operationalId: number;
  usageAmount: number;
  opName?: string;
}

export const productService = {
  // 1. Basic Product CRUD
  getAll: async () => (await api.get<Product[]>("/products")).data,
  getById: async (id: number) => (await api.get<Product>(`/products/${id}`)).data,
  
  // Sends 'sellingPrice' to avoid the 500 error
  create: async (data: Omit<Product, "id">) => 
    (await api.post<Product>("/products", data)).data,
  
  update: async (id: number, data: Partial<Product>) => 
    (await api.put(`/products/${id}`, data)).data,
    
  delete: async (id: number) => 
    (await api.delete(`/products/${id}`)).data,

  // 2. Recipe Management
  getRecipe: async (productId: number) => 
    (await api.get<ProductRecipe[]>(`/products/${productId}/recipe`)).data,
  
  addIngredient: async (data: { productId: number; ingredientId: number; qtyUsed: number }) => 
    (await api.post("/recipe", data)).data, // Matches your '/recipe' route
  
  removeIngredient: async (id: number) => 
    (await api.delete(`/recipe/${id}`)).data,

  // 3. Operational Linking
  getOps: async (productId: number) => 
    (await api.get<ProductOp[]>(`/products/${productId}/ops`)).data,
  
  addOp: async (data: { productId: number; operationalId: number; usageAmount: number }) => 
    (await api.post("/product-ops", data)).data, // Matches your '/product-ops' route
  
  removeOp: async (id: number) => 
    (await api.delete(`/product-ops/${id}`)).data,
};