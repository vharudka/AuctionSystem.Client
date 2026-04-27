import axiosClient from "./axiosClient";
import type { CategoryResponse } from "../models/CategoryResponse";

export const categoryService = {
  getAll: () =>
    axiosClient.get<CategoryResponse[]>("/categories")
};