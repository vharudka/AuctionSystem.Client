import { useParams, Link } from "react-router-dom";
import { useBidsListViewModel } from "../../viewmodels/useBidsListViewModel";

export default function BidsListPage() {
  const { auctionId } = useParams();
  const id = Number(auctionId);

  const { data, loading, error, query, setQuery, toggleSort } =
    useBidsListViewModel(id);

  if (loading) return <div>Loading bids...</div>;
  if (error) return <div>{error}</div>;
  if (!data) return <div>No bids found</div>;

  const sortArrow = (column: string) => {
    if (query.sortBy !== column) return "";
    return query.desc ? " ▼" : " ▲";
  };

  return (
    <div>
      <h1>Bids</h1>

      <p>
        <Link to={`/auctions/${id}`}>Back to Auction</Link>
      </p>

      <table border={1} cellPadding={8} cellSpacing={0}>
        <thead>
          <tr>
            <th onClick={() => toggleSort("amount")} style={{ cursor: "pointer" }}>
              Amount{sortArrow("amount")}
            </th>
            <th onClick={() => toggleSort("userId")} style={{ cursor: "pointer" }}>
              User{sortArrow("userId")}
            </th>
            <th onClick={() => toggleSort("placedAt")} style={{ cursor: "pointer" }}>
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

      <div style={{ marginTop: "20px" }}>
        <button
          disabled={data.page === 1}
          onClick={() => setQuery({ ...query, page: data.page - 1 })}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {data.page} of {Math.ceil(data.totalCount / data.pageSize)}
        </span>

        <button
          disabled={data.page >= Math.ceil(data.totalCount / data.pageSize)}
          onClick={() => setQuery({ ...query, page: data.page + 1 })}
        >
          Next
        </button>
      </div>
    </div>
  );
}