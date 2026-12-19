
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"

import {
    getAllFoodItems,
    getAllCategories,
    createFoodItem,
    deleteFoodItem
} from "../services/foodItemServices"

function FoodItems() {
    const [foodItems, setFoodItems] = useState([])
    const [categories, setCategories] = useState([])

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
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
            category
        })

        setName("")
        setDescription("")
        setPrice("")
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
        <div>
            <h1>My Food Items</h1>

            <h2>Add Food Item</h2>

            <form onSubmit={handleAddFoodItem}>
                <input type="text" placeholder="Food name" value={name} onChange={handleNameChange}
                />

                <input type="text" placeholder="Description" value={description} onChange={handleDescriptionChange}
                />

                <input type="number" placeholder="Price in BD" value={price} onChange={handlePriceChange}
                />

                <select value={category} onChange={handleCategoryChange}
                >
                    <option value="">Choose Category</option>

                    {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                <button type="submit">Add Food Item</button>
            </form>

            <h2>My Food Items</h2>

            {foodItems.map((item) => (
                <div key={item._id}>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <p>{item.price} BD</p>
                    <button onClick={() => navigate(`/food-items/edit/${item._id}`)}>Edit</button>
                    <button onClick={() => handleDeleteFoodItem(item._id)}>Delete </button>
                </div>
            ))}
        </div>
    )
}

export default FoodItems
