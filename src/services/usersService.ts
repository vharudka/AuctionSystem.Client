import axiosClient from "./axiosClient";
import type { UserCreateRequest } from "../models/UserCreateRequest";
import type { UserUpdateRequest } from "../models/UserUpdateRequest";
import type { UserResponse } from "../models/UserResponse";
import type { UserQueryParameters } from "../models/UserQueryParameters";
import type { PagedResult } from "../models/PagedResult";

export const usersService = {
  register: (data: UserCreateRequest) =>
    axiosClient.post<UserResponse>("/users", data),

  getAll: (params: UserQueryParameters) =>
    axiosClient.get<PagedResult<UserResponse>>("/users", { params }),

  getById: (id: number) =>
    axiosClient.get<UserResponse>(`/users/${id}`),

  update: (id: number, data: UserUpdateRequest) =>
    axiosClient.put<UserResponse>(`/users/${id}`, data),

  delete: (id: number) =>
    axiosClient.delete(`/users/${id}`)
};