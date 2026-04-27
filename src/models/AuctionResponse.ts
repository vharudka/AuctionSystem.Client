export interface AuctionResponse {
  id: number;
  title: string;
  description: string;
  category: string;
  categoryId: number;
  startingPrice: number;
  currentPrice: number;
  startDate: string;
  endDate: string;
  status: string;
  ownerId: number;
}