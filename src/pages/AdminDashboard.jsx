
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import axios from "axios"
import "./AdminDashboard.css"

function AdminDashboard() {
  const navigate = useNavigate()
  const [businesses, setBusinesses] = useState([])
  const [totalUsers, setTotalUsers] = useState(0)

  useEffect(() => {
    async function getBusinesses() {
      try {
        const token = localStorage.getItem("token")
        const response = await axios.get(`${import.meta.env.VITE_BACK_END_SERVER_URL}/businesses/admin/all`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        setBusinesses(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    getBusinesses()
  }, [])

  useEffect(() => {
    // get the total number of registered users
  async function getTotalUsers() {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.get( `${import.meta.env.VITE_BACK_END_SERVER_URL}/auth/admin/count`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      setTotalUsers(response.data.totalUsers)
    } catch (error) {
      console.log(error)
    }
  }
  getTotalUsers()
}, [])

// Calculate the total number of businesses
  const totalBusinesses = businesses.length
// Count businesses that have been approved
  const approvedBusinesses = businesses.filter((business) => business.isApproved).length
// Count businesses that are not approved yet
  const pendingBusinesses = businesses.filter((business) => !business.isApproved).length

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header">
      <p className="admin-label">MAKAN ADMIN</p>
      <h1>Admin Dashboard</h1>
      <p>Welcome to Makan Admin Panel</p>
      </div>

      <div className="admin-dashboard-content">
      <div className="admin-stats-grid">
      <div className="admin-stat-card">
        <p>Total Businesses</p>
        <h3>{totalBusinesses}</h3>
        <span>Registered businesses</span>
      </div>
      <div className="admin-stat-card approved-stat">
        <p>Approved Businesses</p>
        <h3>{approvedBusinesses}</h3>
        <span>Active businesses</span>
      </div>
      <div className="admin-stat-card pending-stat">
        <p>Pending Businesses</p>
        <h3>{pendingBusinesses}</h3>
        <span>Awaiting approval</span>
      </div>
      <div className="admin-stat-card users-stat">
  <p>Total Registered Users</p>
  <h3>{totalUsers}</h3>
  <span>Registered accounts</span>
</div>
      </div>

      <div className="admin-quick-actions">
        <div>
        <p className="admin-label">ADMINISTRATION</p>
        <h2>Quick Actions</h2>
        <p>Manage businesses and food categories across Makan.</p>
        </div>
        <div className="admin-action-buttons">
        <button className="admin-action-btn" onClick={() => navigate("/admin/businesses")}> Manage Businesses</button>
        <button className="admin-action-btn secondary-action" onClick={() => navigate("/admin/categories")}>Manage Categories</button>
        </div>
      </div>
      </div>
    </div>
  )
}

export default AdminDashboard
