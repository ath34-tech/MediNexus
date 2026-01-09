import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./navbar.css";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          MediNexus
        </Link>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              {/* Patients list = Dashboard */}
<Link to="/doctor/patients" className="nav-link">
                Patients
              </Link>
    <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <Link to="/doctor/profile" className="nav-link">
                Profile
              </Link>

              <button onClick={handleLogout} className="secondary">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">
              <button>Login</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
