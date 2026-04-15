export interface UpdateUserRequest {
  name: string;
  surname: string;
  password?: string | null;
}