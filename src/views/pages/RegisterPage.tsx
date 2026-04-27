import { useState } from "react";
import { useRegisterViewModel } from "../../viewmodels/useRegisterViewModel";
import { useNavigate, Link } from "react-router-dom";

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
    <div className="page-container">
      <h1 className="page-title">Register</h1>

      <form onSubmit={submit}>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            className="form-input"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            className="form-input"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Surname</label>
          <input
            className="form-input"
            placeholder="Surname"
            value={form.surname}
            onChange={(e) => setForm({ ...form, surname: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button className="form-button" disabled={loading}>
          {loading ? "Loading..." : "Register"}
        </button>
      </form>

      <p>
        Already have an account?{" "}
        <Link className="action-link" to="/login">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;