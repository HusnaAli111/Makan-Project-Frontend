
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"

import {
    getAllFoodItems,
    getAllCategories,
    createFoodItem,
    deleteFoodItem
} from "../services/foodItemServices"

import "./FoodItems.css"

function FoodItems() {
    const [foodItems, setFoodItems] = useState([])
    const [categories, setCategories] = useState([])

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")
    const [category, setCategory] = useState("")
    const navigate = useNavigate()
    

    useEffect(() => {
        async function getData() {
  const categoriesData = await getAllCategories()
  setCategories(categoriesData)

  const foodItemsData = await getAllFoodItems()
  setFoodItems(foodItemsData)
}
        getData()
    }, [])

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

    async function handleAddFoodItem(event) {
        event.preventDefault()

        await createFoodItem({
            name,
            description,
            price: Number(price),
            category,
            image
        })

        setName("")
        setDescription("")
        setPrice("")
        setImage("")
        setCategory("")

        const updatedFoodItems = await getAllFoodItems()
        setFoodItems(updatedFoodItems)
    }

    async function handleDeleteFoodItem(id) {
    await deleteFoodItem(id)

    const updatedFoodItems = await getAllFoodItems()
    setFoodItems(updatedFoodItems)
}

    return (
        <div className="food-items-page">
            <div className="food-items-header">
                <span className="food-items-label">SELLER PORTAL</span>
                <h1>My Food Items</h1>
                <p>Manage your menu and keep your food offerings up to date.</p>
            </div>

            <div className="food-form-card">
                <h2 className="food-section-title">Add Food Item</h2>

                <form className="food-item-form" onSubmit={handleAddFoodItem}>
                    <input className="food-input" type="text" placeholder="Food name" value={name} onChange={handleNameChange}
                    />

                    <input className="food-input" type="text" placeholder="Description" value={description} onChange={handleDescriptionChange}
                    />

                    <input className="food-input" type="number" placeholder="Price in BD" value={price} onChange={handlePriceChange}
                    />
                    <input className="food-input" type="text" placeholder="Food image URL" value={image} onChange={(event) => setImage(event.target.value)}/>

                    <select className="food-input" value={category} onChange={handleCategoryChange}
                    >
                        <option value="">Choose Category</option>

                        {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>

                    <button className="add-food-btn" type="submit">Add Food Item +</button>
                </form>
            </div>

            <div className="food-list-section">
                <h2 className="food-section-title">My Food Items</h2>

                <div className="food-items-grid">
                    {foodItems.map((item) => (
                        <div className="seller-food-card" key={item._id}>
                            <div className="seller-food-icon">🍽️</div>
                            <h3>{item.name}</h3>
                            <p className="seller-food-description">{item.description}</p>
                            <p className="seller-food-price">{item.price} BD</p>
                            <div className="food-card-actions">
                                <button className="edit-food-btn" onClick={() => navigate(`/food-items/edit/${item._id}`)}>Edit</button>
                                <button className="delete-food-btn" onClick={() => handleDeleteFoodItem(item._id)}>Delete </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FoodItems
