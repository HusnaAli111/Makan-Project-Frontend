
import { useNavigate } from "react-router"
import "./Dashboard.css"

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">SELLER PORTAL</span>
          <h1>Seller Dashboard</h1>
          <p>Welcome to Makan! Manage your business from one place.</p>
        </div>
        <div className="dashboard-header-icon">🍽️</div>
      </div>

      <div className="dashboard-content">
        <h2 className="dashboard-section-title">Manage Your Business</h2>
        <p className="dashboard-section-description">Everything you need to run your store.</p>

        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <div className="dashboard-icon business-icon">🏪</div>
            <span className="dashboard-card-number">01</span>
          </div>
          <h2>My Business</h2>
          <p>Manage your business information.</p>
          <button className="dashboard-button" onClick={() => navigate("/my-business")}>View Business <span>→</span></button>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <div className="dashboard-icon food-icon">🍔</div>
            <span className="dashboard-card-number">02</span>
          </div>
          <h2>Food Items</h2>
          <p>Add, edit, and delete your menu items.</p>
          <button className="dashboard-button" onClick={() => navigate("/food-items")}>Manage Food Items <span>→</span></button>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <div className="dashboard-icon orders-icon">📦</div>
            <span className="dashboard-card-number">03</span>
          </div>
          <h2>Orders</h2>
          <p>View customer orders and update their status.</p>
          <button className="dashboard-button" onClick={() => navigate("/orders")}>View Orders <span>→</span></button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
