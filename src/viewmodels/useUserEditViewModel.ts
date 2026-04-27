import { useState, useEffect } from "react";
import { usersService } from "../services/usersService";
import type { UserUpdateRequest } from "../models/UserUpdateRequest";
import type { UserResponse } from "../models/UserResponse";

export const useUserEditViewModel = (id: number) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<UserUpdateRequest>({
    name: "",
    surname: "",
    password: null
  });

  const load = async () => {
    try {
      setLoading(true);
      const res = await usersService.getById(id);
      const user: UserResponse = res.data;

      setForm({
        name: user.name,
        surname: user.surname,
        password: null
      });
    } catch {
      setError("User not found");
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    try {
      setSaving(true);
      setError("");

      await usersService.update(id, form);
      return true;
    } catch (err: any) {
      setError("Failed to update user");
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  return {
    loading,
    saving,
    error,
    form,
    setForm,
    save
  };
};