import { Link } from "react-router-dom";
import { useAuctionListViewModel } from "../../viewmodels/useAuctionListViewModel";

export default function AuctionListPage() {
  const {
    items,
    page,
    totalPages,
    loading,
    error,
    query,
    setQuery,
    deleteAuction
  } = useAuctionListViewModel();

  const sortBy = (column: string) => {
    if (query.sortBy === column) {
      setQuery({ ...query, desc: !query.desc });
    } else {
      setQuery({ ...query, sortBy: column, desc: false });
    }
  };

  const onDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this auction?")) return;
    await deleteAuction(id);
  };

  return (
    <div>
      <h1>Auctions</h1>

      {/* Filters */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Search..."
          value={query.search}
          onChange={e => setQuery({ ...query, search: e.target.value, page: 1 })}
        />

        <select
          value={query.category}
          onChange={e => setQuery({ ...query, category: e.target.value, page: 1 })}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
        </select>

        <select
          value={query.status ?? ""}
          onChange={e =>
            setQuery({
              ...query,
              status: e.target.value || undefined,
              page: 1
            })
          }
        >
          <option value="">All Statuses</option>
          <option value="Draft">Draft</option>
          <option value="Active">Active</option>
          <option value="Finished">Finished</option>
        </select>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th onClick={() => sortBy("title")} style={{ cursor: "pointer" }}>
              Title {query.sortBy === "title" && (query.desc ? "▼" : "▲")}
            </th>

            <th onClick={() => sortBy("currentPrice")} style={{ cursor: "pointer" }}>
              Current Price {query.sortBy === "currentPrice" && (query.desc ? "▼" : "▲")}
            </th>

            <th>Status</th>

            <th onClick={() => sortBy("startDate")} style={{ cursor: "pointer" }}>
              Start Date {query.sortBy === "startDate" && (query.desc ? "▼" : "▲")}
            </th>

            <th onClick={() => sortBy("endDate")} style={{ cursor: "pointer" }}>
              End Date {query.sortBy === "endDate" && (query.desc ? "▼" : "▲")}
            </th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map(a => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>${a.currentPrice}</td>
              <td>{a.status}</td>
              <td>{new Date(a.startDate).toLocaleDateString()}</td>
              <td>{new Date(a.endDate).toLocaleDateString()}</td>

              <td>
                <Link to={`/auctions/${a.id}`}>Details</Link>{" | "}
                <Link to={`/auctions/${a.id}/edit`}>Edit</Link>{" | "}
                <Link
                  to="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onDelete(a.id);
                  }}
                  style={{ color: "red" }}
                >
                  Delete
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page <= 1}
          onClick={() => setQuery({ ...query, page: page - 1 })}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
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