import { useEffect, useState } from "react"
import { useParams } from "react-router"
import api from "../services/api"

function BusinessMenu() {
    const { id } = useParams()

    const [business, setBusiness] = useState(null)
    const [foodItems, setFoodItems] = useState([])
    const [orderItems, setOrderItems] = useState([])
    const [pickupTime, setPickupTime] = useState("")
    const [search, setSearch] = useState("")
const [selectedCategory, setSelectedCategory] = useState("All")

    useEffect(() => {
        async function getBusinessData() {
            const businessResponse = await api.get(`/businesses/${id}`)
            setBusiness(businessResponse.data)
            const foodResponse = await api.get(`/food-items/business/${id}`)
            setFoodItems(foodResponse.data)
        }
        getBusinessData()
    }, [id])

    function addToOrder(item) {
    const existingItem = orderItems.find(
        (orderItem) => orderItem.foodItem === item._id
    )

    if (existingItem) {
        setOrderItems(
            orderItems.map((orderItem) =>
                orderItem.foodItem === item._id
                    ? { ...orderItem, quantity: orderItem.quantity + 1 }
                    : orderItem
            )
        )
    } else {
        setOrderItems([
            ...orderItems,
            {
                foodItem: item._id,
                foodName: item.name,
                quantity: 1,
                priceAtOrder: item.price
            }
        ])
    }
}


async function handlePlaceOrder() {
    if (orderItems.length === 0) {
        alert("Please add food items")
        return
    }

    if (!pickupTime) {
        alert("Please choose pickup time")
        return
    }

    const orderData = {  business: id, items: orderItems, totalPrice,  pickupTime
    }

    try {
        await api.post("/orders", orderData)
        alert("Order placed successfully!")
        setOrderItems([])
        setPickupTime("")
    } catch (error) {
        console.log(error)
    }
}
    if (!business) {
        return <p>Loading business...</p>
    }

    let totalPrice = 0

orderItems.forEach((item) => {
    totalPrice += item.priceAtOrder * item.quantity
})
const categories = [
    ...new Set(foodItems.map((item) => item.category?.name).filter(Boolean))
]

const filteredFoodItems = foodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())

    const matchesCategory = selectedCategory === "All" ||  item.category?.name === selectedCategory

    return matchesSearch && matchesCategory
})

    return (
        <div>
            <h1>{business.name}</h1>
            <p>{business.description}</p>
            <p>{business.address}</p>

            <h2>Menu</h2>

<input type="text" placeholder="Search food items..."  value={search} onChange={(event) => setSearch(event.target.value)}
/>

<select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}
>
    <option value="All">All Categories</option>

    {categories.map((category) => (
        <option key={category} value={category}>
            {category}
        </option>
    ))}
</select>

            {filteredFoodItems.map((item) => (
                <div key={item._id}>
                    <h3>{item.name}</h3>
                  <p>{item.description}</p>
             <p>Price: {item.price} BD</p>

                    <button onClick={() => addToOrder(item)}> Add to Order</button>
                </div>
            ))}

            <h2>Your Order</h2>
            <h3>Total: {totalPrice.toFixed(2)} BD</h3>

            {orderItems.map((item, index) => (
    <div key={index}>
        <p>
            {item.foodName} - {item.quantity} × {item.priceAtOrder} BD
        </p>

        <button onClick={() => {setOrderItems(orderItems.filter((orderItem) => orderItem.foodItem !== item.foodItem))}}> Remove</button>
    </div>
))}
<h3>Choose Pickup Time</h3>

<input type="datetime-local" value={pickupTime} onChange={(event) => setPickupTime(event.target.value)}
/>
<button onClick={handlePlaceOrder}>Place Order</button>

        </div>
    )
}

export default BusinessMenu