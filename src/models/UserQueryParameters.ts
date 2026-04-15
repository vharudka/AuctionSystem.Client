export interface UserQueryParameters {
  search?: string | null;
  sortBy?: string | null;
  desc?: boolean;
  page?: number;
  pageSize?: number;
}