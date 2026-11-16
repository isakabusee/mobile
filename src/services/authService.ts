import { apiRequest } from "./api";
import type { LoginCredentials, RegisterData, User } from "../types/user";

export interface AuthResponse {
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

interface CurrentUserResponse {
  success: boolean;
  data: User;
}

export function login(credentials: LoginCredentials) {
  return apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export function register(details: RegisterData) {
  return apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(details),
  });
}

export async function getCurrentUser(token: string): Promise<User> {
  const response = await apiRequest<CurrentUserResponse>("/auth/me", { token });
  return response.data;
}
