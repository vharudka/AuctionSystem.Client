import { useState } from "react";
import { auctionsService } from "../services/auctionsService";
import type { UpdateAuctionRequest } from "../models/UpdateAuctionRequest";

export const useAuctionUpdateViewModel = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    startingPrice: 0,

    startDateLocal: "",
    startDate: "",

    endDateLocal: "",
    endDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadAuction = async (id: number) => {
    try {
      setLoading(true);
      const res = await auctionsService.getById(id);
      const a = res.data;

      setForm({
        title: a.title,
        description: a.description,
        category: a.category,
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

      const request: UpdateAuctionRequest = {
        title: form.title,
        description: form.description,
        category: form.category,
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
    loading,
    error,
    loadAuction,
    submit
  };
};