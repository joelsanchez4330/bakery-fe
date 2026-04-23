import api from "./axios";

export interface User {
  id: number;
  username: string;
  role: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const userApi = {
  // 1. REGISTER (POST /api/register)
  register: async (payload: any) => {
    const { data } = await api.post("/register", payload);
    return data;
  },

  // 2. LOGIN (POST /api/login)
  // Logic: Saves token to localStorage for use by axios interceptor
  login: async (credentials: any): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/login", credentials);
    
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    
    return data;
  },

  // 3. GET PROFILE (GET /api/users/:id)
  getProfile: async (id: number): Promise<User> => {
    const { data } = await api.get<User>(`/users/${id}`);
    return data;
  },

  // 4. UPDATE USER (PUT /api/users/:id)
  // Handles changing username or updating the password
  update: async (id: number, payload: any): Promise<{ message: string }> => {
    const { data } = await api.put<{ message: string }>(`/users/${id}`, payload);
    return data;
  },

  // Helper: Logout logic
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }
};