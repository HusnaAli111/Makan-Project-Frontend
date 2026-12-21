
import { useEffect, useState } from "react"
import {
    getAllOrders,
    updateOrderStatus
} from "../services/orderService"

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
        <div>
            <h1>My Orders</h1>
            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                orders.map((order) => (
                    <div key={order._id}>
                        <h3>Order #{order._id}</h3>
                        {user.role === "seller" && (
                            <p>Customer: {order.customer?.name}</p>
                        )}
                        <p>Status: {order.status}</p>
                        <p>Total: {order.totalPrice.toFixed(2)} BD</p>
                        <p>Pickup Time: {new Date(order.pickupTime).toLocaleString()}</p>

                        <h4>Order Items:</h4>
                        {order.items.map((item, index) => (
                            <div key={index}>
                                <p>Food: {item.foodName}</p>
                                <p>Quantity: {item.quantity}</p>
                                <p>Price: {item.priceAtOrder} BD</p>
                            </div>
                        ))}
                        {user.role === "seller" && (
                            <>
                                {order.status === "Pending" && (
                                    <div>
                                        <button onClick={() => handleUpdateStatus(order._id, "Accepted")}>Accept</button>

                                        <button onClick={() => handleUpdateStatus(order._id, "Rejected")}>Reject</button>
                                    </div>
                                )}
                                {order.status === "Accepted" && (
                                    <button onClick={() => handleUpdateStatus(order._id, "Preparing")}> Start Preparing</button>
                                )}

                                {order.status === "Preparing" && (
                                    <button onClick={() => handleUpdateStatus(order._id, "Ready for Pickup")}> Ready for Pickup</button>
                                )}
                                {order.status === "Ready for Pickup" && (
                                    <button onClick={() => handleUpdateStatus(order._id, "Collected")}> Mark as Collected </button>
                                )}
                            </>
                        )}
                    </div>
                ))
            )}
        </div>
    )
}

export default Orders
