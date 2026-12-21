
import { useEffect, useState } from "react"
import axios from "axios"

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
    <div>
      <h1>Manage Businesses</h1>

      {businesses.length === 0 ? (
        <p>No businesses found.</p>
      ) : (
        businesses.map((business) => (
          <div key={business._id}>
            <h3>{business.name}</h3>
            <p>Type: {business.businessType}</p>
            <p>Address: {business.address}</p>
            <p>Status: {business.isApproved ? "Approved" : "Pending"}</p>

            {!business.isApproved && (
              <button onClick={() => handleApprove(business._id)}> Approve </button>
            )}

            <button onClick={() => handleDelete(business._id)}>Delete </button>
          </div>
        ))
      )}
    </div>
  )
}

export default AdminBusinesses
