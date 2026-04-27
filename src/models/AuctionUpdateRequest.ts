export interface AuctionUpdateRequest {
  title: string;
  description: string;
  categoryId: number;
  startingPrice: number;
  startDate: string;
  endDate: string;
}