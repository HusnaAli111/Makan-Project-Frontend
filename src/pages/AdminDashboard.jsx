
import { useNavigate } from "react-router"

function AdminDashboard() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome to Makan Admin Panel</p>

      <div>
        <h2>Business Management</h2>
        <p>Review and approve seller businesses.</p>
        <button onClick={() => navigate("/admin/businesses")}>Manage Businesses</button>
      </div>
    </div>
  )
}

export default AdminDashboard
