
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getMyBusiness, updateBusiness } from "../services/businessServices"
import "./EditBusiness.css"

function EditBusiness() {
    const navigate = useNavigate()

    const [business, setBusiness] = useState(null)
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [businessType, setBusinessType] = useState("")
    const [address, setAddress] = useState("")
    const [openingHours, setOpeningHours] = useState("")
    const [image, setImage] = useState("")

    useEffect(() => {
        async function getBusiness() {
            const businessData = await getMyBusiness()

            setBusiness(businessData)
            setName(businessData.name)
            setDescription(businessData.description)
            setBusinessType(businessData.businessType)
            setAddress(businessData.address)
            setOpeningHours(businessData.openingHours)
            setImage(businessData.image || "")
        }

        getBusiness()
    }, [])

    async function handleSubmit(event) {
        event.preventDefault()

        await updateBusiness(business._id, {
            name,
            description,
            businessType,
            address,
            openingHours,
            image
        })

        navigate("/my-business")
    }

    if (!business) {
        return <p className="edit-business-loading">Loading business information...</p>
    }

    return (
        <div className="edit-business-page">
            <div className="edit-business-header">
                <span className="edit-business-label">SELLER PORTAL</span>
                <h1>Edit Business</h1>
                <p>Update your business details and keep your information up to date.</p>
            </div>

            <form className="edit-business-form" onSubmit={handleSubmit}>
                <div className="edit-form-heading">
                    <h2>Business Information</h2>
                    <p>Make changes to your business profile below.</p>
                </div>

                <div className="edit-form-group">
                    <label>Business Name:</label>
                    <input type="text" value={name} onChange={(event) => setName(event.target.value)}
                    />
                </div>

                <div className="edit-form-group">
                    <label>Description:</label>
                    <input type="text" value={description} onChange={(event) => setDescription(event.target.value)}
                    />
                </div>

                <div className="edit-form-group">
                    <label>Business Type:</label>
                    <select value={businessType} onChange={(event) => setBusinessType(event.target.value)}
                    >
                        <option value="cafe">Cafe</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="home-based">Home Based</option>
                    </select>
                </div>

                <div className="edit-form-group">
                    <label>Address:</label>
                    <input type="text" value={address} onChange={(event) => setAddress(event.target.value)}
                    />
                </div>

                <div className="edit-form-group">
                    <label>Opening Hours:</label>
                    <input type="text" value={openingHours} onChange={(event) => setOpeningHours(event.target.value)} placeholder="Example: 8 AM - 10 PM"
                    />
                </div>

                <div className="edit-form-group">
                    <label>Business Image URL:</label>
                    <input type="text"   value={image}   onChange={(event) => setImage(event.target.value)}
                    />
                </div>

                <div className="edit-form-actions">
                    <button className="update-business-btn" type="submit">Update Business</button>

                    <button className="cancel-business-btn" type="button" onClick={() => navigate("/my-business")}>Cancel </button>
                </div>
            </form>
        </div>
    )
}

export default EditBusiness
