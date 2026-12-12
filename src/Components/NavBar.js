import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../Styles/NavBar.css";

function NavBar({ isLoggedIn, setIsLoggedIn }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName");
  const userEmail = localStorage.getItem("userEmail");
  const userRole = localStorage.getItem("userRole");
  const isAdmin = userRole === "admin" || userEmail === "khalil2007@hub.com";

  return (
    <nav className="navbar">

      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <Link to="/" className="logo-special">
          <span className="logo-icon">🎪</span>

          <div className="logo-text">
            <span className="logo-khalil">Khalil</span>
            <span className="logo-hub">Hub Lebanon</span>
          </div>
        </Link>

        {isLoggedIn && (
          <span className="user-name-left">
            {isAdmin
              ? `${userName} • Admin`
              : userName}
          </span>
        )}
      </div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div className={menuOpen ? "links active" : "links"}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>

        {isLoggedIn && !isAdmin && (
          <Link to="/events" onClick={() => setMenuOpen(false)}>
          Events
          </Link>
)}

        {isLoggedIn && isAdmin && (
          <Link to="/admin" onClick={() => setMenuOpen(false)}>
            Admin
          </Link>
        )}

        {/* Contact بس للـ user العادي اللي عامل login، مش للـ Admin */}
        {isLoggedIn && !isAdmin && (
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        )}

        {!isLoggedIn ? (
          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        ) : (
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("userName");
              localStorage.removeItem("userEmail");
              setIsLoggedIn(false);
              setMenuOpen(false);
              navigate("/login");
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default NavBar;