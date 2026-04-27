import axiosClient from "./axiosClient";
import type { BidCreateRequest } from "../models/BidCreateRequest";
import type { BidResponse } from "../models/BidResponse";
import type { PagedResult } from "../models/PagedResult";
import type { BidQueryParameters } from "../models/BidQueryParameters";

export const bidsService = {
  create: (auctionId: number, data: BidCreateRequest) =>
    axiosClient.post<BidResponse>(`/auctions/${auctionId}/bids`, data),

  getAll: (auctionId: number, params: BidQueryParameters) =>
    axiosClient.get<PagedResult<BidResponse>>(`/auctions/${auctionId}/bids`, { params })
};