
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getAllBusinesses } from "../services/businessServices"
import "./BrowseBusinesses.css"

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

        const matchesType =
            businessType === "All" || business.businessType === businessType

        return matchesSearch && matchesType
    })

    return (
        <div className="browse-page">

            {/* Page Header */}
            <section className="browse-header">
                <span>DISCOVER LOCAL FOOD</span>
                <h1>Explore <span>Businesses.</span></h1>
                <p>Find your favourite local food spots and discover something delicious.</p>
            </section>

            {/* Search and Filter */}
            <section className="browse-content">

                <div className="browse-filters">
                    <input
                        type="text"
                        placeholder="Search businesses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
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
                </div>

                <div className="browse-results-heading">
                    <h2>All Businesses</h2>
                    <p>{filteredBusinesses.length} businesses found</p>
                </div>

                {/* Business Cards */}
                {filteredBusinesses.length === 0 ? (
                    <div className="no-businesses">
                        <h3>No businesses found</h3>
                        <p>Try searching with a different name or category.</p>
                    </div>
                ) : (
                    <div className="business-grid">
                        {filteredBusinesses.map((business) => (
                            <div className="browse-business-card" key={business._id}>

                                <img
                                    src={business.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"}
                                    alt={business.name}
                                />

                                <div className="browse-card-info">
                                    <span className="business-type">
                                        {business.businessType}
                                    </span>

                                    <h3>{business.name}</h3>

                                    <p>{business.description}</p>

                                    <p className="business-address">
                                        {business.address}
                                    </p>

                                    <button
                                        onClick={() => navigate(`/businesses/${business._id}`)}
                                    >
                                        View Menu →
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </section>
        </div>
    )
}

export default BrowseBusinesses
