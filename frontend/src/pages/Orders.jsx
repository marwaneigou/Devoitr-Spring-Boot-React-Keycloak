import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Orders = ({ token }) => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setOrders(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchOrders();
    }, [token]);

    return (
        <div className="p-4">
            <h2 className="text-2xl mb-4">My Orders</h2>
            <div className="space-y-4">
                {orders.map(o => (
                    <div key={o.id} className="bg-white p-4 shadow rounded border-l-4 border-blue-500">
                        <div className="flex justify-between">
                            <div>
                                <span className="font-bold">Order #{o.id}</span>
                                {/* Simple check: If ownerId implies it's not me, or I'm viewing all, show it.
                                    In real app, pass isAdmin prop to this component. */}
                                <span className="text-gray-400 text-xs ml-2">({o.ownerId})</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-sm ${o.status === 'CREATED' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                                {o.status}
                            </span>
                        </div>
                        <div className="mt-2 text-gray-600">
                            <p>Date: {new Date(o.orderDate).toLocaleString()}</p>
                            <div className="ml-4 mt-2 text-sm bg-gray-50 p-2 rounded">
                                <p className="font-bold">Items:</p>
                                <ul className="list-disc pl-4">
                                    {o.items && o.items.map((item, idx) => (
                                        <li key={idx}>Product ID: {item.productId} x {item.quantity} (@ ${item.price})</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="mt-2 text-right">
                            <span className="text-xl font-bold">${o.totalAmount}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
