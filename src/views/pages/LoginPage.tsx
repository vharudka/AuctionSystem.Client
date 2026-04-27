import { useState } from "react";
import { useLoginViewModel } from "../../viewmodels/useLoginViewModel";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
  const { login, loading, error } = useLoginViewModel();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e: any) => {
    e.preventDefault();
    const ok = await login({ username, password });
    if (ok) navigate("/auctions");
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Login</h1>

      <form onSubmit={submit}>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            className="form-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button className="form-button" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>

      <p>
        Don't have an account?{" "}
        <Link className="action-link" to="/register">
          Register here
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;