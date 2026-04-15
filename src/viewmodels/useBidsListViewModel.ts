import { useState, useEffect } from "react";
import { bidsService } from "../services/bidsService";
import type { BidQueryParameters } from "../models/BidQueryParameters";
import type { PagedResult } from "../models/PagedResult";
import type { BidResponse } from "../models/BidResponse";

export const useBidsListViewModel = (auctionId: number) => {
  const [data, setData] = useState<PagedResult<BidResponse> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState<BidQueryParameters>({
    sortBy: "placedAt",
    desc: true,
    page: 1,
    pageSize: 10
  });

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await bidsService.getAll(auctionId, query);
      setData(res.data);
    } catch {
      setError("Failed to load bids");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [query]);

  const toggleSort = (column: string) => {
    if (query.sortBy === column) {
      setQuery({ ...query, desc: !query.desc });
    } else {
      setQuery({ ...query, sortBy: column, desc: false });
    }
  };

  return {
    data,
    loading,
    error,
    query,
    setQuery,
    toggleSort
  };
};