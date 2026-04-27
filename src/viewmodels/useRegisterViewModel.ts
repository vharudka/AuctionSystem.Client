import { useState } from "react";
import { usersService } from "../services/usersService.ts";
import type { UserCreateRequest } from "../models/UserCreateRequest.ts";

export const useRegisterViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const register = async (data: UserCreateRequest) => {
    try {
      setLoading(true);
      setError("");

      await usersService.register(data);
      return true;
    } catch {
      setError("Registration failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, register };
};