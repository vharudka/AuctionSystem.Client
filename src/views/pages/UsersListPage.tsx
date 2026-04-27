import { Link } from "react-router-dom";
import { useUsersListViewModel } from "../../viewmodels/useUsersListViewModel";
import "../../App.css";

export default function UsersListPage() {
  const { data, loading, error, query, setQuery, toggleSort, deleteUser } =
    useUsersListViewModel();

  if (loading) return <div className="page-container">Loading users...</div>;
  if (error) return <div className="page-container form-error">{error}</div>;
  if (!data) return <div className="page-container">No data</div>;

  const sortArrow = (column: string) => {
    if (query.sortBy !== column) return "";
    return query.desc ? " ▼" : " ▲";
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Users</h1>

      {/* Search */}
      <div className="filter-bar">
        <input
          placeholder="Search..."
          value={query.search ?? ""}
          onChange={e => setQuery({ ...query, search: e.target.value, page: 1 })}
        />
      </div>

      <table className="table">
        <thead>
          <tr>
            <th onClick={() => toggleSort("name")}>
              Name{sortArrow("name")}
            </th>
            <th onClick={() => toggleSort("surname")}>
              Surname{sortArrow("surname")}
            </th>
            <th onClick={() => toggleSort("username")}>
              Username{sortArrow("username")}
            </th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.items.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.surname}</td>
              <td>{u.username}</td>
              <td>
                <Link className="action-link" to={`/users/${u.id}`}>
                  View
                </Link>
                {" | "}
                <Link className="action-link" to={`/users/${u.id}/edit`}>
                  Edit
                </Link>
                {" | "}
                <a
                  href="#"
                  className="action-delete"
                  onClick={e => {
                    e.preventDefault();
                    if (confirm(`Delete user ${u.name} ${u.surname}?`)) {
                      deleteUser(u.id);
                    }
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
          disabled={data.page === 1}
          onClick={() => setQuery({ ...query, page: data.page - 1 })}
        >
          Prev
        </button>

        <span>
          Page {data.page} of {data.totalPages}
        </span>

        <button
          disabled={data.page >= data.totalPages}
          onClick={() => setQuery({ ...query, page: data.page + 1 })}
        >
          Next
        </button>
      </div>
    </div>
  );
}