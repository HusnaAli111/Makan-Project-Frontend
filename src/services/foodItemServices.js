
import api from "./api"

export async function getAllFoodItems() {
  const response = await api.get("/food-items")
  return response.data
}

export async function getAllCategories() {
  const response = await api.get("/categories")
  return response.data
}

export async function createFoodItem(foodItemData) {
  const response = await api.post("/food-items", foodItemData)
  return response.data
}

export async function deleteFoodItem(id) {
  const response = await api.delete(`/food-items/${id}`)
  return response.data
}
export async function getFoodItem(id) {
    const response = await api.get(`/food-items/${id}`)
    return response.data
}
export async function updateFoodItem(id, foodItemData) {
    const response = await api.put(`/food-items/${id}`, foodItemData)
    return response.data
}
