import { useState, useEffect } from "react";
import { usersService } from "../services/usersService";
import type { UserResponse } from "../models/UserResponse";

export const useUserDetailsViewModel = (id: number) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState<UserResponse | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await usersService.getById(id);
      setUser(res.data);
    } catch {
      setError("User not found");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  return {
    loading,
    error,
    user,
    reload: load
  };
};