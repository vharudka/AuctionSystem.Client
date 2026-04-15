import { useState, useEffect } from "react";
import { usersService } from "../services/usersService";
import type { UserQueryParameters } from "../models/UserQueryParameters";
import type { PagedResult } from "../models/PagedResult";
import type { UserResponse } from "../models/UserResponse";

export const useUsersListViewModel = () => {
  const [data, setData] = useState<PagedResult<UserResponse> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState<UserQueryParameters>({
    search: "",
    sortBy: "name",
    desc: false,
    page: 1,
    pageSize: 10
  });

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await usersService.getAll(query);
      setData(res.data);
    } catch {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [query]);

  const toggleSort = (column: string) => {
    if (query.sortBy === column) {
      setQuery({ ...query, desc: !query.desc });
    } else {
      setQuery({ ...query, sortBy: column, desc: false });
    }
  };

  const deleteUser = async (id: number) => {
    try {
      await usersService.delete(id);
      load(); // reload after delete
    } catch {
      setError("Failed to delete user");
    }
  };

  return {
    data,
    loading,
    error,
    query,
    setQuery,
    toggleSort,
    deleteUser
  };
};