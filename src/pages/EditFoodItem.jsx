
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getFoodItem, updateFoodItem } from "../services/foodItemServices"
import { getAllCategories } from "../services/foodItemServices"
import "./EditFoodItem.css"

function EditFoodItem() {
    const navigate = useNavigate()
    const { id } = useParams()

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")
    const [category, setCategory] = useState("")
    const [categories, setCategories] = useState([])

    useEffect(() => {
        async function getData() {
            const foodItem = await getFoodItem(id)

            setName(foodItem.name)
            setDescription(foodItem.description)
            setPrice(foodItem.price)
             setImage(foodItem.image || "")
            setCategory(foodItem.category._id)

            const categoriesData = await getAllCategories()
            setCategories(categoriesData)
        }
        getData()
    }, [id])

    function handleNameChange(event) {
        setName(event.target.value)
    }

    function handleDescriptionChange(event) {
        setDescription(event.target.value)
    }

    function handlePriceChange(event) {
        setPrice(event.target.value)
    }

    function handleCategoryChange(event) {
        setCategory(event.target.value)
    }

    async function handleSubmit(event) {
        event.preventDefault()

        await updateFoodItem(id, {
            name,
            description,
            price: Number(price),
            category,
            image
        })

        navigate("/food-items")
    }

    return (
        <div className="edit-food-page">
            <h1 className="edit-food-title">Edit Food Item</h1>

            <form className="edit-food-form" onSubmit={handleSubmit}>
                <input className="edit-food-input" type="text" value={name} onChange={handleNameChange}  placeholder="Food name"
                />

                <input className="edit-food-input" type="text"  value={description} onChange={handleDescriptionChange} placeholder="Description"
                />

                <input className="edit-food-input"  type="number" value={price} onChange={handlePriceChange}  placeholder="Price in BD"
                />

                <input className="edit-food-input" type="text" value={image} onChange={(event) => setImage(event.target.value)} placeholder="Food image URL"/>

                <select className="edit-food-input" value={category} onChange={handleCategoryChange} required>
                    <option value="">Choose Category</option>

                    {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                <div className="edit-food-actions">
                    <button className="update-food-btn" type="submit">Update Food Item</button>

                    <button className="cancel-food-btn" type="button" onClick={() => navigate("/food-items")}> Cancel</button>
                </div>
            </form>
        </div>
    )
}

export default EditFoodItem
