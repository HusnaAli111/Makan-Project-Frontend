
import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router"
import "./Homepage.css"

function Homepage({ user }) {
    const [businesses, setBusinesses] = useState([])
    const [categories, setCategories] = useState([])

    const url = import.meta.env.VITE_BACK_END_SERVER_URL

    useEffect(() => {
        async function getData() {
            try {
                const businessResponse = await axios.get(`${url}/businesses`)
                const categoryResponse = await axios.get(`${url}/categories`)

                setBusinesses(businessResponse.data)
                setCategories(categoryResponse.data)
            } catch (error) {
                console.log("Error loading homepage data", error)
            }
        }
        getData()
    }, [])

    return (
        <div className="homepage">

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-label">DISCOVER LOCAL FOOD</span>

                    <h1>
                        Good food is
                        <span> closer than you think.</span>
                    </h1>

                    <p>
                        Discover amazing food businesses around you.
                        Find your favourites and order for pickup with Makan.
                    </p>

                    <Link to="/browse-businesses" className="hero-btn"> Explore Food → </Link>
                </div>

                <div className="hero-image">
                    <img  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"   alt="Delicious burger"
                    />
                </div>
            </section>

           

            {/* Seller Section */}
            {!user && (
                <section className="seller-banner">
                    <div>
                        <h2>Have a food business?</h2>
                        <p>Join Makan and let more customers discover your food.</p>
                    </div>

                    <Link to="/sign-up" className="seller-btn"> Join Makan → </Link>
                </section>
            )}

        </div>
    )
}

export default Homepage
