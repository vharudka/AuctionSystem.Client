import { useState } from "react";
import { auctionsService } from "../services/auctionsService";
import type { AuctionResponse } from "../models/AuctionResponse";

export const useAuctionDetailsViewModel = () => {
  const [auction, setAuction] = useState<AuctionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async (id: number) => {
    try {
      setLoading(true);
      setError("");

      const res = await auctionsService.getById(id);
      setAuction(res.data);
    } catch {
      setError("Failed to load auction");
    } finally {
      setLoading(false);
    }
  };

  return {
    auction,
    loading,
    error,
    load
  };
};