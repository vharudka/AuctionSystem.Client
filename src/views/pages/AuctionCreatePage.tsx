import { useNavigate } from "react-router-dom";
import { useAuctionCreateViewModel } from "../../viewmodels/useAuctionCreateViewModel";

export default function AuctionCreatePage() {
  const navigate = useNavigate();
  const { form, setForm, categories, loading, error, submit } =
    useAuctionCreateViewModel();

  const onSubmit = async () => {
    const created = await submit();
    if (created) {
      navigate(`/auctions/${created.id}`);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Create Auction</h1>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-textarea"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Starting Price</label>
        <input
          className="form-input"
          type="number"
          value={form.startingPrice}
          onChange={e =>
            setForm({ ...form, startingPrice: Number(e.target.value) })
          }
        />
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select
          className="form-input"
          value={form.categoryId}
          onChange={e =>
            setForm({ ...form, categoryId: Number(e.target.value) })
          }
        >
          <option value={0}>Select category</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Start Date</label>
        <input
          className="form-input"
          type="datetime-local"
          value={form.startDateLocal}
          onChange={e => {
            const local = e.target.value;
            const iso = new Date(local).toISOString();
            setForm({ ...form, startDateLocal: local, startDate: iso });
          }}
        />
      </div>

      <div className="form-group">
        <label className="form-label">End Date</label>
        <input
          className="form-input"
          type="datetime-local"
          value={form.endDateLocal}
          onChange={e => {
            const local = e.target.value;
            const iso = new Date(local).toISOString();
            setForm({ ...form, endDateLocal: local, endDate: iso });
          }}
        />
      </div>

      {error && <div className="form-error">{error}</div>}

      <button className="form-button" disabled={loading} onClick={onSubmit}>
        {loading ? "Creating..." : "Create Auction"}
      </button>
    </div>
  );
}