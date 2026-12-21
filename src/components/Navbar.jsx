
import { Link } from 'react-router'

function Navbar({ user, handleLogout }) {
  return (
    <nav>
      <Link to='/'>Homepage</Link>

      {user ? (
        <>
          <Link to='/dashboard'>Dashboard</Link>

          {user.role === "customer" && (
            <>
              <Link to='/browse-businesses'>Browse Businesses</Link>
              <Link to='/orders'>My Orders</Link>
            </>
          )}

          {user.role === "seller" && (
            <>
              <Link to='/my-business'>My Business</Link>
              <Link to='/food-items'>Food Items</Link>
              <Link to='/orders'>Orders</Link>
            </>
          )}

          <button onClick={handleLogout}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to='/sign-up'>Sign Up</Link>
          <Link to='/sign-in'>Sign In</Link>
        </>
      )}
    </nav>
  )
}

export default Navbar
