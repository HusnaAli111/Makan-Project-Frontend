
import { useNavigate } from "react-router"

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Seller Dashboard</h1>
      <p>Welcome to Nearby Bites!</p>

      <div>
        <h2>My Business</h2>
        <p>Manage your business information.</p>
        <button onClick={() => navigate("/my-business")}>
    View Business
</button>
      </div>

      <div>
        <h2>Food Items</h2>
        <p>Add, edit, and delete your menu items.</p>
        <button onClick={() => navigate("/food-items")}>Manage Food Items</button>
      </div>

      <div>
        <h2>Orders</h2>
        <p>View customer orders and update their status.</p>
        <button onClick={() => navigate("/orders")}>View Orders</button>
      </div>
    </div>
  );
}

export default Dashboard;
