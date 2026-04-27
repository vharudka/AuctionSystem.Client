import { useState } from "react";
import { bidsService } from "../services/bidsService";
import type { BidCreateRequest } from "../models/BidCreateRequest";

export const useBidCreateViewModel = (auctionId: number) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const submit = async () => {
    setError("");
    setSuccess(false);

    const value = Number(amount);

    if (isNaN(value) || value <= 0) {
      setError("Amount must be a positive number");
      return;
    }

    const request: BidCreateRequest = { amount: value };

    try {
      setLoading(true);
      await bidsService.create(auctionId, request);
      setSuccess(true);
      setAmount("");
    } catch {
      setError("Failed to place bid");
    } finally {
      setLoading(false);
    }
  };

  return {
    amount,
    setAmount,
    loading,
    error,
    success,
    submit
  };
};