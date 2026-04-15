import axiosClient from "./axiosClient";
import type { LoginRequest } from "../models/LoginRequest";
import type { AuthResponse } from "../models/AuthResponse";

export const authService = {
  login: (data: LoginRequest) =>
    axiosClient.post<AuthResponse>("/auth/login", data)
};