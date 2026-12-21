
import { Link } from 'react-router'
import './Navbar.css'

function Navbar({ user, handleLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">M</span>
        <span>Makan</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        {user && (
          <>
            {user.role === "admin" && (
              <>
                <Link to="/admin">Dashboard</Link>
                <Link to="/admin/businesses">Businesses</Link>
                <Link to="/admin/categories">Categories</Link>
              </>
            )}

            {user.role === "seller" && (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/my-business">My Business</Link>
                <Link to="/food-items">Food Items</Link>
                <Link to="/orders">Orders</Link>
              </>
            )}

            {user.role === "customer" && (
              <>
                <Link to="/browse-businesses">Browse Businesses</Link>
                <Link to="/orders">My Orders</Link>
              </>
            )}
          </>
        )}
      </div>

      <div className="navbar-actions">
        {user ? (
          <button className="logout-btn" onClick={handleLogout}>
            Sign Out
          </button>
        ) : (
          <>
            <Link to="/sign-in" className="login-btn">Sign In</Link>
            <Link to="/sign-up" className="signup-btn">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
