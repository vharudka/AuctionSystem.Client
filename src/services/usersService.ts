import axiosClient from "./axiosClient";
import type { CreateUserRequest } from "../models/CreateUserRequest";
import type { UpdateUserRequest } from "../models/UpdateUserRequest";
import type { UserResponse } from "../models/UserResponse";
import type { UserQueryParameters } from "../models/UserQueryParameters";

export const usersService = {
  register: (data: CreateUserRequest) =>
    axiosClient.post<UserResponse>("/users", data),

  getAll: (params: UserQueryParameters) =>
    axiosClient.get("/users", { params }),

  getById: (id: number) =>
    axiosClient.get<UserResponse>(`/users/${id}`),

  update: (id: number, data: UpdateUserRequest) =>
    axiosClient.put<UserResponse>(`/users/${id}`, data),

  delete: (id: number) =>
    axiosClient.delete(`/users/${id}`)
};