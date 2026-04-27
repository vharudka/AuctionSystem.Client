export interface UserUpdateRequest {
  name: string;
  surname: string;
  password?: string | null;
}