export interface AuctionQueryParameters {
  categoryId?: number;
  status?: string;
  search?: string;
  sortBy?: string;
  desc?: boolean;
  page: number;
  pageSize: number;
}