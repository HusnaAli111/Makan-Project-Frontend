
import { useEffect, useState } from "react"
import {
    getAllOrders,
    updateOrderStatus
} from "../services/orderService"
import "./Order.css"

function Orders({ user }) {
    const [orders, setOrders] = useState([])

    useEffect(() => {
        async function getOrders() {
            const ordersData = await getAllOrders()
            setOrders(ordersData)
        }
        getOrders()
    }, [])

    async function handleUpdateStatus(id, status) {
        await updateOrderStatus(id, status)
        const updatedOrders = await getAllOrders()
        setOrders(updatedOrders)
    }

    return (
        <div className="orders-page">
            <div className="orders-header">
                <span>MAKAN ORDERS</span>
                <h1>My Orders</h1>
                <p>Keep track of your food orders and their status.</p>
            </div>

            <div className="orders-container">
                {orders.length === 0 ? (
                    <p className="no-orders">No orders found.</p>
                ) : (
                    orders.map((order) => (
                        <div className="order-card" key={order._id}>
                            <div className="order-card-heading">
                                <h3>Order #{order._id}</h3>
                                <span className="order-status">{order.status}</span>
                            </div>

                            {user.role === "seller" && (
                                <p className="order-customer">Customer: {order.customer?.name}</p>
                            )}

                            <p>Status: {order.status}</p>
                            <p>Total: {order.totalPrice.toFixed(2)} BD</p>
                            <p>Pickup Time: {new Date(order.pickupTime).toLocaleString()}</p>

                            <div className="order-items">
                                <h4>Order Items:</h4>
                                {order.items.map((item, index) => (
                                    <div className="order-item" key={index}>
                                        <p>Food: {item.foodName}</p>
                                        <p>Quantity: {item.quantity}</p>
                                        <p>Price: {item.priceAtOrder} BD</p>
                                    </div>
                                ))}
                            </div>

                            {user.role === "seller" && (
                                <>
                                    {order.status === "Pending" && (
                                        <div className="order-actions">
                                            <button className="accept-btn" onClick={() => handleUpdateStatus(order._id, "Accepted")}>Accept</button>

                                            <button className="reject-btn" onClick={() => handleUpdateStatus(order._id, "Rejected")}>Reject</button>
                                        </div>
                                    )}
                                    {order.status === "Accepted" && (
                                        <button className="order-action-btn" onClick={() => handleUpdateStatus(order._id, "Preparing")}> Start Preparing</button>
                                    )}
                                    {order.status === "Preparing" && (
                                        <button className="order-action-btn" onClick={() => handleUpdateStatus(order._id, "Ready for Pickup")}> Ready for Pickup</button>
                                    )}
                                    {order.status === "Ready for Pickup" && (
                                        <button className="order-action-btn" onClick={() => handleUpdateStatus(order._id, "Collected")}> Mark as Collected </button>
                                    )}
                                </>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default Orders
