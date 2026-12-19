
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getMyBusiness } from "../services/businessServices"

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
        return <p>Loading business information...</p>
    }

    return (
        <div>
            <h1>My Business</h1>

            <h2>{business.name}</h2>
            <p>{business.description}</p>
            <p>Business Type: {business.businessType}</p>
            <p>Address: {business.address}</p>
            <p>Status: {business.isApproved ? "Approved" : "Waiting for the Approval"}</p>
            <button onClick={() => navigate("/my-business/edit")}>
    Edit Business
</button>
        </div>
    )
}

export default MyBusiness
