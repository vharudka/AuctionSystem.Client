import axiosClient from "./axiosClient";
import type { AuctionCreateRequest } from "../models/AuctionCreateRequest";
import type { AuctionUpdateRequest } from "../models/AuctionUpdateRequest";
import type { AuctionQueryParameters } from "../models/AuctionQueryParameters";
import type { PagedResult } from "../models/PagedResult";
import type { AuctionResponse } from "../models/AuctionResponse";

export const auctionsService = {
  create: (data: AuctionCreateRequest) =>
    axiosClient.post<AuctionResponse>("/auctions", data),

  update: (id: number, data: AuctionUpdateRequest) =>
    axiosClient.put<AuctionResponse>(`/auctions/${id}`, data),

  getAll: (params: AuctionQueryParameters) =>
    axiosClient.get<PagedResult<AuctionResponse>>("/auctions", { params }),

  getById: (id: number) =>
    axiosClient.get<AuctionResponse>(`/auctions/${id}`),

  delete: (id: number) =>
    axiosClient.delete(`/auctions/${id}`)
};