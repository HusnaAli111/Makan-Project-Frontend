
import { useState } from "react"
import { useNavigate } from "react-router"
import { signUp } from "../services/authService"
import "./Signup.css"

function Signup() {
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    passwordConf: "",
    role: "customer"
  })

  const { name, email, password, passwordConf, role } = formData

  function handleChange(event) {
    setError("")
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setSubmitting(true)
      await signUp(formData)
      navigate("/sign-in")
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign up. Please try again.")
      setSubmitting(false)
    }
  }

  function isFormInvalid() {
    return !(name && email && password && password === passwordConf)
  }

  return (
    <main className="signup-page">
      <div className="signup-card">
      <p className="signup-brand">MAKAN</p>
      <h1>Sign Up</h1>
      <p className="signup-subtitle">Create your account and join Makan.</p>
      <p className="error">{error}</p>

      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="signup-field">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            name="name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            name="email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label htmlFor="confirm">Confirm Password:</label>
          <input
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label htmlFor="role">Account Type:</label>
          <select
            id="role"
            name="role"
            value={role}
            onChange={handleChange}
          >
            <option value="customer">Customer</option>
            <option value="seller">Seller</option>
          </select>
        </div>

        <div className="signup-buttons">
          <button className="signup-submit-btn" type="submit" disabled={isFormInvalid() || submitting}>
            {submitting ? "Signing up..." : "Sign Up"}
          </button>

          <button className="signup-cancel-btn" type="button" onClick={() => navigate("/")}>Cancel
          </button>
        </div>
      </form>
      </div>
    </main>
  )
}

export default Signup
