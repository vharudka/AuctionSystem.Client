import { useParams, Link } from "react-router-dom";
import { useBidListViewModel } from "../../viewmodels/useBidListViewModel";

export default function BidListPage() {
  const { auctionId } = useParams();
  const id = Number(auctionId);

  const
  {
    data,
    loading,
    error,
    query,
    setQuery,
    toggleSort,
    page,
    totalPages
  } = useBidListViewModel(id);

  if (loading) return <div className="page-container">Loading bids...</div>;
  if (error) return <div className="page-container form-error">{error}</div>;
  if (!data) return <div className="page-container">No bids found</div>;

  const sortArrow = (column: string) => {
    if (query.sortBy !== column) return "";
    return query.desc ? " ▼" : " ▲";
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Bids</h1>

      <Link className="action-link" to={`/auctions`}>
        Back to Auction
      </Link>
      <br />
      <Link className="action-link" to={`/auctions/${auctionId}/bids/create`}>
        Create Bid
      </Link>
    
      <table className="table">
        <thead>
          <tr>
            <th onClick={() => toggleSort("amount")}>
              Amount{sortArrow("amount")}
            </th>
            <th onClick={() => toggleSort("userId")}>
              User{sortArrow("userId")}
            </th>
            <th onClick={() => toggleSort("placedAt")}>
              Placed At{sortArrow("placedAt")}
            </th>
          </tr>
        </thead>

        <tbody>
          {data.items.map(b => (
            <tr key={b.id}>
              <td>${b.amount}</td>
              <td>{b.userId}</td>
              <td>{new Date(b.placedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          disabled={page <= 1}
          onClick={() => setQuery({ ...query, page: page - 1 })}
        >
          Prev
        </button>

        <span>
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => setQuery({ ...query, page: page + 1 })}
        >
          Next
        </button>
      </div>
    </div>
  );
}