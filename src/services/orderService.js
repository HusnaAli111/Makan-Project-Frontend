
import api from "./api"

export async function getAllOrders() {
    const response = await api.get("/orders")
    return response.data
}

export async function updateOrderStatus(id, status) {
    const response = await api.put(`/orders/${id}`, { status })
    return response.data
}
