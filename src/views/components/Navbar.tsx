import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    marginRight: "20px",
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: "none",
    color: isActive ? "black" : "#555"
  });

  return (
    <nav
      style={{
        padding: "12px",
        borderBottom: "1px solid #ccc",
        marginBottom: "20px",
        fontSize: "18px"
      }}
    >
      <NavLink to="/auctions" style={linkStyle}>
        Auctions
      </NavLink>

      <NavLink to="/users" style={linkStyle}>
        Users
      </NavLink>

      <NavLink to="/users/create" style={linkStyle}>
        Create User
      </NavLink>

      <NavLink to="/auctions/create" style={linkStyle}>
        Create Auction
      </NavLink>
    </nav>
  );
}