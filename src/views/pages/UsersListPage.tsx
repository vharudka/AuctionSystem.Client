import { Link } from "react-router-dom";
import { useUsersListViewModel } from "../../viewmodels/useUsersListViewModel";

export default function UsersListPage() {
  const { data, loading, error, query, setQuery, toggleSort, deleteUser } =
    useUsersListViewModel();

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>{error}</div>;
  if (!data) return <div>No data</div>;

  const sortArrow = (column: string) => {
    if (query.sortBy !== column) return "";
    return query.desc ? " ▼" : " ▲";
  };

  return (
    <div>
      <h1>Users</h1>

      <input
        placeholder="Search..."
        value={query.search ?? ""}
        onChange={e => setQuery({ ...query, search: e.target.value, page: 1 })}
      />

      <table>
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
            <th></th>
          </tr>
        </thead>

        <tbody>
          {data.items.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.surname}</td>
              <td>{u.username}</td>
              <td>
                <Link to={`/users/view/${u.id}`}>View</Link>
                {" | "}
                <Link to={`/users/edit/${u.id}`}>Edit</Link>
                {" | "}
                <button
                  onClick={() => {
                    if (confirm(`Delete user ${u.name} ${u.surname}?`)) {
                      deleteUser(u.id);
                    }
                  }}
                  style={{
                    color: "red",
                    cursor: "pointer",
                    background: "none",
                    border: "none"
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button
          disabled={data.page === 1}
          onClick={() => setQuery({ ...query, page: data.page - 1 })}
        >
          Prev
        </button>

        <span>
          Page {data.page} of {Math.ceil(data.totalCount / data.pageSize)}
        </span>

        <button
          disabled={data.page * data.pageSize >= data.totalCount}
          onClick={() => setQuery({ ...query, page: data.page + 1 })}
        >
          Next
        </button>
      </div>
    </div>
  );
}