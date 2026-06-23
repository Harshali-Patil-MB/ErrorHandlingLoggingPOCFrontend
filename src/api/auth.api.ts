import API from "./axios";
import type { ApiResponse } from "../types/api";
import type { User } from "../types/domain";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export async function register(payload: RegisterPayload) {
  const response = await API.post<ApiResponse<{ user: User }>>(
    "/auth/register",
    payload,
  );
  return response.data;
}

export async function login(payload: LoginPayload) {
  const response = await API.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    payload,
  );
  return response.data;
}

