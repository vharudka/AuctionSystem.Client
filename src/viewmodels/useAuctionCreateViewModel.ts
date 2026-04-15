import { useState } from "react";
import { auctionsService } from "../services/auctionsService";
import type { CreateAuctionRequest } from "../models/CreateAuctionRequest";

export const useAuctionCreateViewModel = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    startingPrice: 0,
    category: "",

    startDateLocal: "",
    startDate: "",

    endDateLocal: "",
    endDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      setLoading(true);
      setError("");

      const request: CreateAuctionRequest = {
        title: form.title,
        description: form.description,
        startingPrice: form.startingPrice,
        category: form.category,
        startDate: form.startDate,
        endDate: form.endDate
      };

      const res = await auctionsService.create(request);
      return res.data;
    } catch (err: any) {
      setError("Failed to create auction");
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
    submit
  };
};