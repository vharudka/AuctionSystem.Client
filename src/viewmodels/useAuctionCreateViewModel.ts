import { useState, useEffect } from "react";
import { auctionsService } from "../services/auctionsService";
import { categoryService } from "../services/categoryService";
import type { AuctionCreateRequest } from "../models/AuctionCreateRequest";
import type { CategoryResponse } from "../models/CategoryResponse";

export const useAuctionCreateViewModel = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    startingPrice: 0,
    categoryId: 0,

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

  const submit = async () => {
    try {
      setLoading(true);
      setError("");

      const request: AuctionCreateRequest = {
        title: form.title,
        description: form.description,
        startingPrice: form.startingPrice,
        categoryId: form.categoryId,
        startDate: form.startDate,
        endDate: form.endDate
      };

      const res = await auctionsService.create(request);
      return res.data;
    } catch {
      setError("Failed to create auction");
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
    submit
  };
};