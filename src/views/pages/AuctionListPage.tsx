import { Link } from "react-router-dom";
import { useAuctionListViewModel } from "../../viewmodels/useAuctionListViewModel";

export default function AuctionListPage() {
  const {
    items,
    categories,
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
    <div className="page-container">
      <h1 className="page-title">Auctions</h1>

      {/* Filters */}
      <div className="filter-bar">
        <input
          placeholder="Search..."
          value={query.search}
          onChange={e => setQuery({ ...query, search: e.target.value, page: 1 })}
        />

        {/* Category filter */}
        <select
          value={query.categoryId ?? ""}
          onChange={e =>
            setQuery({
              ...query,
              categoryId: e.target.value ? Number(e.target.value) : undefined,
              page: 1
            })
          }
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Status filter */}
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
      {error && <div className="form-error">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th onClick={() => sortBy("title")}>
              Title {query.sortBy === "title" && (query.desc ? "▼" : "▲")}
            </th>

            <th onClick={() => sortBy("currentPrice")}>
              Current Price {query.sortBy === "currentPrice" && (query.desc ? "▼" : "▲")}
            </th>

            <th>Status</th>

            <th onClick={() => sortBy("startDate")}>
              Start Date {query.sortBy === "startDate" && (query.desc ? "▼" : "▲")}
            </th>

            <th onClick={() => sortBy("endDate")}>
              End Date {query.sortBy === "endDate" && (query.desc ? "▼" : "▲")}
            </th>

            <th>Category</th>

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
              <td>{a.category}</td>

              <td>
                <Link className="action-link" to={`/auctions/${a.id}`}>
                  View
                </Link>{" "}
                |{" "}
                <Link className="action-link" to={`/auctions/${a.id}/edit`}>
                  Edit
                </Link>{" "}
                |{" "}
                <Link className="action-link" to={`/auctions/${a.id}/bids`}>
                  Bids
                </Link>{" "}
                |{" "}
                <a
                  href="#"
                  className="action-delete"
                  onClick={(e) => {
                    e.preventDefault();
                    onDelete(a.id);
                  }}
                >
                  Delete
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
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