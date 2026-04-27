import { useParams, Link } from "react-router-dom";
import { useBidCreateViewModel } from "../../viewmodels/useBidCreateViewModel";

export default function BidCreatePage() {
  const { auctionId } = useParams();
  const id = Number(auctionId);

  const { amount, setAmount, loading, error, success, submit } =
    useBidCreateViewModel(id);

  return (
    <div className="page-container">
      <h1 className="page-title">Place a Bid</h1>

      <p>
        <Link className="action-link" to={`/auctions/${id}`}>
          Back to Auction
        </Link>
      </p>

      <div className="form-group">
        <label className="form-label">Bid Amount</label>
        <input
          className="form-input"
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          min="0"
          step="0.01"
        />
      </div>

      {error && <div className="form-error">{error}</div>}
      {success && (
        <div style={{ color: "green", marginTop: "10px" }}>
          Bid placed successfully!
        </div>
      )}

      <button className="form-button" onClick={submit} disabled={loading}>
        {loading ? "Submitting..." : "Submit Bid"}
      </button>
    </div>
  );
}