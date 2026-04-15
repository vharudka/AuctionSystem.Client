import { useState, useEffect } from "react";
import { auctionsService } from "../services/auctionsService";
import type { AuctionQueryParameters } from "../models/AuctionQueryParameters";
import type { AuctionResponse } from "../models/AuctionResponse";

export const useAuctionListViewModel = () => {
  const [items, setItems] = useState<AuctionResponse[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [query, setQuery] = useState<AuctionQueryParameters>({
    category: "",
    status: undefined,
    search: "",
    sortBy: "",
    desc: false,
    page: 1,
    pageSize: 10 // fixed
  });

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await auctionsService.getAll(query);

      setItems(res.data.items);
      setPage(res.data.page);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      setError("Failed to load auctions");
    } finally {
      setLoading(false);
    }
  };

  const deleteAuction = async (id: number) => {
    try {
      await auctionsService.delete(id);
      load();
    } catch {
      setError("Failed to delete auction");
    }
  };

  useEffect(() => {
    load();
  }, [query]);

  return {
    items,
    page,
    totalPages,
    loading,
    error,
    query,
    setQuery,
    deleteAuction
  };
};