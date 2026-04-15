import { useParams, Link } from "react-router-dom";
import { useBidCreateViewModel } from "../../viewmodels/useBidCreateViewModel";

export default function BidCreatePage() {
  const { auctionId } = useParams();
  const id = Number(auctionId);

  const { amount, setAmount, loading, error, success, submit } =
    useBidCreateViewModel(id);

  return (
    <div>
      <h1>Place a Bid</h1>

      <p>
        <Link to={`/auctions/${id}`}>Back to Auction</Link>
      </p>

      <div>
        <label>Bid Amount:</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          min="0"
          step="0.01"
        />
      </div>

      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div style={{ color: "green" }}>Bid placed successfully!</div>}

      <button onClick={submit} disabled={loading}>
        {loading ? "Submitting..." : "Submit Bid"}
      </button>
    </div>
  );
}