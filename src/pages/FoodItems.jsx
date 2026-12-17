import { useEffect, useState } from "react";

function FoodItems() {
  const [foodItems, setFoodItems] = useState([])

  useEffect(() => {
    async function getFoodItems() {
      try {
        const response = await api.get("/food-items")
        setFoodItems(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    getFoodItems()
  }, [])

  return (
    <div>
      <h1>My Food Items</h1>

      {foodItems.map((item) => (
        <div key={item._id}>
          <h3>{item.name}</h3>
          
          <p>{item.description}</p>
          <p>Price: {item.price} BD</p>
        </div>
      ))}
    </div>
  )
}

export default FoodItems;
