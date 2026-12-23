
import { useState } from "react"
import { useNavigate } from "react-router"
import { createBusiness } from "../services/businessServices"
import "./CreateBusiness.css"

function CreateBusiness() {
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [businessType, setBusinessType] = useState("cafe")
    const [address, setAddress] = useState("")
    const [openingHours, setOpeningHours] = useState("")
    const [image, setImage] = useState("")

    async function handleSubmit(event) {
        event.preventDefault()

        await createBusiness({
            name,
            description,
            businessType,
            address,
            openingHours,
            image
        })

        alert("Business created successfully! Waiting for admin approval.")
        navigate("/my-business")
    }

    return (
        <div className="create-business-page">
            <div className="create-business-header">
                <span className="create-business-label">SELLER PORTAL</span>
                <h1>Create Your Business</h1>
                <p>Enter your business details to join Makan.</p>
            </div>

            <form className="create-business-form" onSubmit={handleSubmit}>
                <div className="create-form-heading">
                    <h2>Business Information</h2>
                    <p>Fill in the details about your business.</p>
                </div>

                <div className="create-form-group">
                    <label>Business Name:</label>
                    <input type="text" value={name} onChange={(event) => setName(event.target.value)} required />
                </div>

                <div className="create-form-group">
                    <label>Description:</label>
                    <input type="text" value={description} onChange={(event) => setDescription(event.target.value)} />
                </div>

                <div className="create-form-group">
                    <label>Business Type:</label>
                    <select value={businessType} onChange={(event) => setBusinessType(event.target.value)}>
                        <option value="cafe">Cafe</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="home-based">Home Based</option>
                    </select>
                </div>

                <div className="create-form-group">
                    <label>Address:</label>
                    <input type="text" value={address} onChange={(event) => setAddress(event.target.value)}  />
                </div>

                <div className="create-form-group">
                    <label>Opening Hours:</label>
                    <input type="text" value={openingHours} onChange={(event) => setOpeningHours(event.target.value)} placeholder="Example: 8 AM - 10 PM" />
                </div>

                <div className="create-form-group">
                    <label>Business Image URL:</label>
                    <input type="text" value={image} onChange={(event) => setImage(event.target.value)} placeholder="Paste your image URL here" />
                </div>

                <div className="create-form-actions">
                    <button className="create-business-btn" type="submit">Create Business +</button>
                    <button className="cancel-create-btn" type="button" onClick={() => navigate("/my-business")}>Cancel</button>
                </div>
            </form>
        </div>
    )
}

export default CreateBusiness
