import { useNavigate } from "react-router-dom";
import { useAuctionCreateViewModel } from "../../viewmodels/useAuctionCreateViewModel";

export default function AuctionCreatePage() {
  const navigate = useNavigate();
  const { form, setForm, loading, error, submit } =
    useAuctionCreateViewModel();

  const onSubmit = async () => {
    const created = await submit();
    if (created) {
      navigate(`/auctions/${created.id}`);
    }
  };

  return (
    <div>
      <h1>Create Auction</h1>

      <div>
        <label>Title</label>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
      </div>

      <div>
        <label>Description</label>
        <textarea
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <div>
        <label>Starting Price</label>
        <input
          type="number"
          value={form.startingPrice}
          onChange={e =>
            setForm({ ...form, startingPrice: Number(e.target.value) })
          }
        />
      </div>

      <div>
        <label>Category</label>
        <input
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
      </div>

      <div>
        <label>Start Date</label>
        <input
          type="datetime-local"
          value={form.startDateLocal}
          onChange={e => {
            const local = e.target.value;
            const iso = new Date(local).toISOString();

            setForm({
              ...form,
              startDateLocal: local,
              startDate: iso
            });
          }}
        />
      </div>

      <div>
        <label>End Date</label>
        <input
          type="datetime-local"
          value={form.endDateLocal}
          onChange={e => {
            const local = e.target.value;
            const iso = new Date(local).toISOString();

            setForm({
              ...form,
              endDateLocal: local,
              endDate: iso
            });
          }}
        />
      </div>

      {error && <div style={{ color: "red" }}>{error}</div>}

      <button disabled={loading} onClick={onSubmit}>
        {loading ? "Creating..." : "Create Auction"}
      </button>
    </div>
  );
}