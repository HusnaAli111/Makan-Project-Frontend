
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import axios from "axios"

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

  const totalBusinesses = businesses.length
  const approvedBusinesses = businesses.filter((business) => business.isApproved).length
  const pendingBusinesses = businesses.filter((business) => !business.isApproved).length

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome to Makan Admin Panel</p>

      <div>
        <h2>Total Businesses</h2>
        <h3>{totalBusinesses}</h3>
      </div>
      <div>
        <h2>Approved Businesses</h2>
        <h3>{approvedBusinesses}</h3>
      </div>
      <div>
        <h2>Pending Businesses</h2>
        <h3>{pendingBusinesses}</h3>
      </div>
      <div>
  <h2>Total Registered Users</h2>
  <h3>{totalUsers}</h3>
</div>
      <div>
        <h2>Quick Actions</h2>
        <button onClick={() => navigate("/admin/businesses")}> Manage Businesses</button>
        <button onClick={() => navigate("/admin/categories")}>Manage Categories</button>
      </div>
    </div>
  )
}

export default AdminDashboard
