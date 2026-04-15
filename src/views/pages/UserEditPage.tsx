import { useParams, useNavigate } from "react-router-dom";
import { useUserEditViewModel } from "../../viewmodels/useUserEditViewModel";

export default function UserEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = Number(id);

  const { loading, saving, error, form, setForm, save } =
    useUserEditViewModel(userId);

  const onSubmit = async () => {
    const ok = await save();
    if (ok) navigate(`/users/view/${userId}`);
  };

  if (loading) return <div>Loading user...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>Edit User</h1>

      <div>
        <label>Name</label>
        <input
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div>
        <label>Surname</label>
        <input
          value={form.surname}
          onChange={e => setForm({ ...form, surname: e.target.value })}
        />
      </div>

      <div>
        <label>New Password (optional)</label>
        <input
          type="password"
          value={form.password ?? ""}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
      </div>

      {error && <div style={{ color: "red" }}>{error}</div>}

      <button disabled={saving} onClick={onSubmit}>
        {saving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}