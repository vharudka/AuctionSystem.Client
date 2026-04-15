export interface AuctionResponse {
  id: number;
  title: string;
  description: string;
  category: string;
  startingPrice: number;
  currentPrice: number;
  startDate: string;
  endDate: string;
  status: string;
  ownerId: number;
}