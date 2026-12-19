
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
