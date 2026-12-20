
import { useEffect, useState } from "react"
import { getAllOrders } from "../services/orderService"

function Orders() {
    const [orders, setOrders] = useState([])

    useEffect(() => {
        async function getOrders() {
            const ordersData = await getAllOrders()
            setOrders(ordersData)
        }
        getOrders()
    }, [])

    return (
        <div>
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                orders.map((order) => (
                    <div key={order._id}>
                        <h3>Order #{order._id}</h3>
                        <p>Status: {order.status}</p>
                        <p>Total: {order.totalPrice} BD</p>
                        <p>Pickup Time: {order.pickupTime}</p>
                    </div>
                ))
            )}
        </div>
    )
}

export default Orders
