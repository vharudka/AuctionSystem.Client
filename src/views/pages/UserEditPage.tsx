import { useParams, useNavigate, Link } from "react-router-dom";
import { useUserEditViewModel } from "../../viewmodels/useUserEditViewModel";

export default function UserEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = Number(id);

  const { loading, saving, error, form, setForm, save } =
    useUserEditViewModel(userId);

  const onSubmit = async () => {
    const ok = await save();
    if (ok) navigate(`/users/${userId}`);
  };

  if (loading) return <div className="page-container">Loading user...</div>;
  if (error) return <div className="page-container form-error">{error}</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Edit User</h1>

      <div className="form-group">
        <label className="form-label">Name</label>
        <input
          className="form-input"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Surname</label>
        <input
          className="form-input"
          value={form.surname}
          onChange={e => setForm({ ...form, surname: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">New Password (optional)</label>
        <input
          className="form-input"
          type="password"
          value={form.password ?? ""}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
      </div>

      {error && <div className="form-error">{error}</div>}

      <button className="form-button" disabled={saving} onClick={onSubmit}>
        {saving ? "Saving..." : "Save"}
      </button>

      <br />
      <br />
      <Link className="action-link" to="/users">
        Back to list
      </Link>
    </div>
  );
}