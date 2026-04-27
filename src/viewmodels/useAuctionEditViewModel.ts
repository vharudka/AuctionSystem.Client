import { useState, useEffect } from "react";
import { auctionsService } from "../services/auctionsService";
import { categoryService } from "../services/categoryService";
import type { AuctionUpdateRequest } from "../models/AuctionUpdateRequest";
import type { CategoryResponse } from "../models/CategoryResponse";

export const useAuctionEditViewModel = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    categoryId: 0,
    startingPrice: 0,

    startDateLocal: "",
    startDate: "",

    endDateLocal: "",
    endDate: ""
  });

  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    categoryService.getAll().then(res => {
      setCategories(res.data);
    });
  }, []);

  const loadAuction = async (id: number) => {
    try {
      setLoading(true);
      const res = await auctionsService.getById(id);
      const a = res.data;

      setForm({
        title: a.title,
        description: a.description,
        categoryId: a.categoryId,
        startingPrice: a.startingPrice,

        startDateLocal: a.startDate.slice(0, 16),
        startDate: a.startDate,

        endDateLocal: a.endDate.slice(0, 16),
        endDate: a.endDate
      });
    } catch {
      setError("Failed to load auction");
    } finally {
      setLoading(false);
    }
  };

  const submit = async (id: number) => {
    try {
      setLoading(true);
      setError("");

      const request: AuctionUpdateRequest = {
        title: form.title,
        description: form.description,
        categoryId: form.categoryId,
        startingPrice: form.startingPrice,
        startDate: form.startDate,
        endDate: form.endDate
      };

      const res = await auctionsService.update(id, request);
      return res.data;
    } catch {
      setError("Failed to update auction");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    setForm,
    categories,
    loading,
    error,
    loadAuction,
    submit
  };
};