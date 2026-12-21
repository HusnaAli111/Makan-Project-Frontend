
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getAllBusinesses } from "../services/businessServices"

function BrowseBusinesses() {
    const [businesses, setBusinesses] = useState([])
    const [search, setSearch] = useState("")
    const [businessType, setBusinessType] = useState("All")

    const navigate = useNavigate()

    useEffect(() => {
        async function getBusinesses() {
            const businessesData = await getAllBusinesses()
            setBusinesses(businessesData)
        }

        getBusinesses()
    }, [])

    const filteredBusinesses = businesses.filter((business) => {
        const matchesSearch = business.name.toLowerCase().includes(search.toLowerCase())

        const matchesType =businessType === "All" || business.businessType === businessType

        return matchesSearch && matchesType
    })

    return (
        <div>
            <h1>Explore Businesses</h1>

            <input type="text" placeholder="Search businesses..." value={search} onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
            >
                <option value="All">All Businesses</option>
                <option value="cafe">Cafe</option>
                <option value="restaurant">Restaurant</option>
                <option value="home-based">Home-based</option>
            </select>

            {filteredBusinesses.length === 0 ? (
                <p>No businesses found.</p>
            ) : (
                filteredBusinesses.map((business) => (
                    <div key={business._id}>
                        <h2>{business.name}</h2>
                        <p>{business.description}</p>
                        <p>Type: {business.businessType}</p>
                        <p>Address: {business.address}</p>

                        <button onClick={() => navigate(`/businesses/${business._id}`)}>View Menu</button>
                    </div>
                ))
            )}
        </div>
    )
}

export default BrowseBusinesses
