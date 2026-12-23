
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getMyBusiness } from "../services/businessServices"
import "./MyBusiness.css"

function MyBusiness() {
    const [business, setBusiness] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        async function getBusiness() {
            const businessData = await getMyBusiness()
            setBusiness(businessData)
        }

        getBusiness()
    }, [])

    if (!business) {
        return <p className="business-loading">Loading business information...</p>
    }

    return (
        <div className="my-business-page">
            <div className="my-business-header">
                <span className="business-label">SELLER PORTAL</span>
                <h1>My Business</h1>
                <p>Manage and view your business information.</p>
            </div>

            <div className="business-profile-card">
                <div className="business-profile-top">
                    <div className="business-profile-icon">🏪</div>
                    <span className={business.isApproved ? "business-status approved" : "business-status pending"}>
                        {business.isApproved ? "Approved" : "Waiting for the Approval"}
                    </span>
                </div>

                <h2>{business.name}</h2>
                <p className="business-description">{business.description}</p>

                <div className="business-details">
                    <div className="business-detail">
                        <span className="detail-label">Business Type</span>
                        <p>{business.businessType}</p>
                    </div>

                    <div className="business-detail">
                        <span className="detail-label">Address</span>
                        <p>{business.address}</p>
                    </div>
                </div>

                <button className="edit-business-btn" onClick={() => navigate("/my-business/edit")}>Edit Business →</button>
            </div>
        </div>
    )
}

export default MyBusiness
