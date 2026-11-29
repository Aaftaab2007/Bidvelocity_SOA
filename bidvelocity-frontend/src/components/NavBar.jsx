import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }

    return location.pathname.startsWith(path);
  };

  const isAdmin = user?.role === "ADMIN";

  return (
    <nav className="navbar">

      <Link to="/dashboard" className="brand">
        <span className="brand-icon">⚡</span>
        BidVelocity
      </Link>

      <div className="nav-links">

        <Link
          to="/dashboard"
          className={isActive("/dashboard") ? "active" : ""}
        >
          Dashboard
        </Link>

        <Link
          to="/auctions"
          className={isActive("/auctions") ? "active" : ""}
        >
          Auctions
        </Link>

        {isAdmin && (
          <Link
            to="/create-auction"
            className={
              isActive("/create-auction") ? "active" : ""
            }
          >
            Create Auction
          </Link>
        )}

        <Link
          to="/payments"
          className={isActive("/payments") ? "active" : ""}
        >
          Payments
        </Link>

      </div>

      <div className="nav-user">

        <span className="user-badge">
          👤
          <strong>{user?.username}</strong>

          {isAdmin && (
            <span className="admin-badge">
              ADMIN
            </span>
          )}
        </span>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;