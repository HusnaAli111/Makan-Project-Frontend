
import { useEffect, useState } from "react"
import axios from "axios"

function Category() {
    const [categories, setCategories] = useState([])
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [editId, setEditId] = useState(null)

    const token = localStorage.getItem("token")
    const url = import.meta.env.VITE_BACK_END_SERVER_URL

    async function getCategories() {
        const response = await axios.get(`${url}/categories`, {
        headers: { Authorization: `Bearer ${token}` }
        })
        setCategories(response.data)
    }

    useEffect(() => {
        getCategories()
    }, [])

    async function handleSubmit(event) {
        event.preventDefault()

        const categoryData = { name, description }

        if (editId) {
            await axios.put(`${url}/categories/${editId}`, categoryData, {
                headers: { Authorization: `Bearer ${token}` }
            })
        } else {
            await axios.post(`${url}/categories`, categoryData, {
                headers: { Authorization: `Bearer ${token}` }
            })
        }
        setName("")
        setDescription("")
        setEditId(null)
        getCategories()
    }

    function handleEdit(category) {
        setEditId(category._id)
        setName(category.name)
        setDescription(category.description || "")
    }

    async function handleDelete(id) {
        const confirmDelete = window.confirm("Are you sure you want to delete this category?")
        if (!confirmDelete) return

        await axios.delete(`${url}/categories/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })

        getCategories()
    }

    return (
        <div>
            <h1>Manage Categories</h1>

            <form onSubmit={handleSubmit}>
    <input  placeholder="Category name"  value={name} onChange={(e) => setName(e.target.value)}
    />

    <textarea  placeholder="Category description"   value={description}  onChange={(e) => setDescription(e.target.value)}
    />

    <button type="submit">  Save Category</button>

    <button type="button" onClick={() => {
    setEditId(null)
    setName("")
    setDescription("")
}}>
    Cancel
</button>
</form>

            <h2>All Categories</h2>

            {categories.length === 0 ? (
                <p>No categories found.</p>
            ) : (
                categories.map((category) => (
                    <div key={category._id}>
                        <h3>{category.name}</h3>
                        <p>{category.description}</p>

                        <button onClick={() => handleEdit(category)}> Edit</button>

                        <button onClick={() => handleDelete(category._id)}> Delete </button>
                    </div>
                ))
            )}
        </div>
    )
}

export default Category
