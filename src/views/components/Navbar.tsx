import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <NavLink
          to="/auctions"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Auctions
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Users
        </NavLink>

        <NavLink
          to="/auctions/create"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Create Auction
        </NavLink>
      </div>

      <div className="navbar-right">
        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}