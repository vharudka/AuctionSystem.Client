export interface AuctionQueryParameters {
  category?: string;
  status?: string;
  search?: string;
  sortBy?: string;
  desc?: boolean;
  page: number;
  pageSize: number;
}