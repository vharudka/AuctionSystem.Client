import { useState } from "react";
import { useLoginViewModel } from "../../viewmodels/useLoginViewModel";
import { useNavigate } from "react-router-dom";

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
    <div>
      <h1>Login</h1>

      <form onSubmit={submit}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;