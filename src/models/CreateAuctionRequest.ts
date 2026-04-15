export interface CreateAuctionRequest {
  title: string;
  description: string;
  startingPrice: number;
  startDate: string;
  endDate: string;
  category: string;
}