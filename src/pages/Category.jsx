
import { useEffect, useState } from "react"
import axios from "axios"
import "./Category.css"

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
        <div className="category-page">
            <div className="category-header">
                <p className="category-label">MAKAN ADMIN</p>
                <h1>Manage Categories</h1>
                <p>Organise the food categories available on Makan.</p>
            </div>

            <div className="category-content">
            <div className="category-form-card">
            <h2>{editId ? "Edit Category" : "Add New Category"}</h2>

            <form className="category-form" onSubmit={handleSubmit}>
    <input className="category-input" placeholder="Category name"  value={name} onChange={(e) => setName(e.target.value)}
    />

    <textarea className="category-input category-textarea"  placeholder="Category description"   value={description}  onChange={(e) => setDescription(e.target.value)}
    />

    <button className="category-save-btn" type="submit">  Save Category</button>

    <button className="category-cancel-btn" type="button" onClick={() => {
    setEditId(null)
    setName("")
    setDescription("")
}}>
    Cancel
</button>
</form>
            </div>

            <div className="category-list-section">
            <h2>All Categories</h2>

            {categories.length === 0 ? (
                <p className="category-empty">No categories found.</p>
            ) : (
                categories.map((category) => (
                    <div className="category-card" key={category._id}>
                        <div className="category-card-info">
                        <h3>{category.name}</h3>
                        <p>{category.description}</p>
                        </div>

                        <div className="category-card-actions">
                        <button className="category-edit-btn" onClick={() => handleEdit(category)}> Edit</button>

                        <button className="category-delete-btn" onClick={() => handleDelete(category._id)}> Delete </button>
                        </div>
                    </div>
                ))
            )}
            </div>
            </div>
        </div>
    )
}

export default Category
