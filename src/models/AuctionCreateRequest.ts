export interface AuctionCreateRequest {
  title: string;
  description: string;
  startingPrice: number;
  startDate: string;
  endDate: string;
  categoryId: number;
}