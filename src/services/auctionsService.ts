import axiosClient from "./axiosClient";
import type { CreateAuctionRequest } from "../models/CreateAuctionRequest";
import type { UpdateAuctionRequest } from "../models/UpdateAuctionRequest";
import type { AuctionQueryParameters } from "../models/AuctionQueryParameters";

export const auctionsService = {
  create: (data: CreateAuctionRequest) =>
    axiosClient.post("/auctions", data),

  update: (id: number, data: UpdateAuctionRequest) =>
    axiosClient.post(`/auctions/${id}`, data),

  getAll: (params: AuctionQueryParameters) =>
    axiosClient.get("/auctions", { params }),

  getById: (id: number) =>
    axiosClient.get(`/auctions/${id}`),

  delete: (id: number) =>
    axiosClient.delete(`/auctions/${id}`)
};