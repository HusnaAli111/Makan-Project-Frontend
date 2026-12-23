
import { useEffect, useState } from "react"
import axios from "axios"
import "./AdminBusinesses.css"

function AdminBusinesses() {
  const [businesses, setBusinesses] = useState([])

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

  useEffect(() => {
    getBusinesses()
  }, [])

  async function handleApprove(id) {
    try {
      const token = localStorage.getItem("token")

      await axios.put(`${import.meta.env.VITE_BACK_END_SERVER_URL}/businesses/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      getBusinesses()
    } catch (error) {
      console.log(error)
    }
  }

  async function handleDelete(id) {
    const Delete = window.confirm("Are you sure you want to delete this business?")

    if (!Delete)
         return

    try {
      const token = localStorage.getItem("token")

      await axios.delete(  `${import.meta.env.VITE_BACK_END_SERVER_URL}/businesses/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      getBusinesses()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="admin-businesses-page">
      <div className="admin-businesses-header">
        <p className="admin-businesses-label">MAKAN ADMIN</p>
        <h1>Manage Businesses</h1>
        <p>Review, approve and manage seller businesses.</p>
      </div>

      <div className="admin-businesses-content">
      <div className="admin-businesses-summary">
        <h2>All Businesses</h2>
        <span>{businesses.length} Businesses</span>
      </div>

      {businesses.length === 0 ? (
        <p className="admin-businesses-empty">No businesses found.</p>
      ) : (
        businesses.map((business) => (
          <div className="admin-business-card" key={business._id}>
            <div className="admin-business-info">
            <h3>{business.name}</h3>
            <p>Type: {business.businessType}</p>
            <p>Address: {business.address}</p>
            <span className={business.isApproved ? "business-status approved" : "business-status pending"}>
            {business.isApproved ? "Approved" : "Pending"}
            </span>
            </div>

            <div className="admin-business-actions">
            {!business.isApproved && (
              <button className="business-approve-btn" onClick={() => handleApprove(business._id)}> Approve </button>
            )}

            <button className="business-delete-btn" onClick={() => handleDelete(business._id)}>Delete </button>
            </div>
          </div>
        ))
      )}
      </div>
    </div>
  )
}

export default AdminBusinesses
