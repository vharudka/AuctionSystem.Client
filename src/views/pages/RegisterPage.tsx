import { useState } from "react";
import { useRegisterViewModel } from "../../viewmodels/useRegisterViewModel";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const { register, loading, error } = useRegisterViewModel();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    name: "",
    surname: "",
    password: ""
  });

  const submit = async (e: any) => {
    e.preventDefault();
    const ok = await register(form);
    if (ok) navigate("/login");
  };

  return (
    <div>
      <h1>Register</h1>

      <form onSubmit={submit}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Surname"
          value={form.surname}
          onChange={(e) => setForm({ ...form, surname: e.target.value })}
        />

        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button disabled={loading}>
          {loading ? "Loading..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;