
import api from "./api"

export async function getMyBusiness() {
    const response = await api.get("/businesses/my-business")
    return response.data
}

export async function updateBusiness(id, businessData) {
    const response = await api.put(`/businesses/${id}`, businessData)
    return response.data
}
export async function getAllBusinesses() {
    const response = await api.get("/businesses")
    return response.data
}
export async function createBusiness(businessData) {
    const response = await api.post("/businesses", businessData)
    return response.data
}


