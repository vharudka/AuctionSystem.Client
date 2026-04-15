export interface UpdateAuctionRequest {
  title: string;
  description: string;
  category: string;
  startingPrice: number;
  startDate: string;
  endDate: string;
}