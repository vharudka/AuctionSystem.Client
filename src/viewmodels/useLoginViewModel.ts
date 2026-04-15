import { useState } from "react";
import { authService } from "../services/authService";
import type { LoginRequest } from "../models/LoginRequest";

export const useLoginViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (data: LoginRequest) => {
    try {
      setLoading(true);
      setError("");

      const res = await authService.login(data);
      localStorage.setItem("token", res.data.token);

      return true;
    } catch {
      setError("Invalid username or password");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, login };
};