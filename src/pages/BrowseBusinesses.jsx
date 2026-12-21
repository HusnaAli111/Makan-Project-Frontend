import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getAllBusinesses } from "../services/businessServices"

function BrowseBusinesses() {
    const [businesses, setBusinesses] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        async function getBusinesses() {
            const businessesData = await getAllBusinesses()
            setBusinesses(businessesData)
        }

        getBusinesses()
    }, [])

    return (
        <div>
            <h1>Explore Businesses</h1>

            {businesses.length === 0 ? (
                <p>No businesses available yet.</p>
            ) : (
                businesses.map((business) => (
                    <div key={business._id}>
                        <h2>{business.name}</h2>
                        <p>{business.description}</p>
                        <p>Type: {business.businessType}</p>
                        <p>Address: {business.address}</p>

                        <button onClick={() => navigate(`/businesses/${business._id}`)}> View Menu</button>
                    </div>
                ))
            )}
        </div>
    )
}

export default BrowseBusinesses