
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getMyBusiness, updateBusiness } from "../services/businessServices"

function EditBusiness() {
    const navigate = useNavigate()

    const [business, setBusiness] = useState(null)
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [businessType, setBusinessType] = useState("")
    const [address, setAddress] = useState("")
    const [openingHours, setOpeningHours] = useState("")

    useEffect(() => {
        async function getBusiness() {
            const businessData = await getMyBusiness()

            setBusiness(businessData)
            setName(businessData.name)
            setDescription(businessData.description)
            setBusinessType(businessData.businessType)
            setAddress(businessData.address)
            setOpeningHours(businessData.openingHours)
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
            openingHours
        })

        navigate("/my-business")
    }

    if (!business) {
        return <p>Loading business information...</p>
    }

    return (
        <div>
            <h1>Edit Business</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Business Name:</label>
                    <input type="text" value={name}  onChange={(event) => setName(event.target.value)}
                    />
                </div>

                <div>
                    <label>Description:</label>
                    <input  type="text"  value={description}  onChange={(event) => setDescription(event.target.value)}
                    />
                </div>

                <div>
                    <label>Business Type:</label>
                    <select value={businessType} onChange={(event) => setBusinessType(event.target.value)}
                    >
                        <option value="cafe">Cafe</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="home-based">Home Based</option>
                    </select>
                </div>

                <div>
                    <label>Address:</label>
                    <input type="text" value={address}   onChange={(event) => setAddress(event.target.value)}
                    />
                </div>

                <div>
                    <label>Opening Hours:</label>
                    <input type="text" value={openingHours} onChange={(event) => setOpeningHours(event.target.value)}   placeholder="Example: 8 AM - 10 PM"
                    />
                </div>

                <button type="submit">Update Business</button>

                <button type="button" onClick={() => navigate("/my-business")}>Cancel </button>
            </form>
        </div>
    )
}

export default EditBusiness
