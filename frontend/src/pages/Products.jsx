import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Products = ({ token, roles }) => {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const isAdmin = roles.includes('ADMIN');

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/products', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!isAdmin) return;
        try {
            await axios.post('http://localhost:8080/api/products',
                { name, price: parseFloat(price), stock: parseInt(stock), description: 'Desc' },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchProducts();
            setName(''); setPrice(''); setStock('');
        } catch (err) {
            alert('Error adding product ' + err.message);
        }
    };

    const handleOrder = async (product) => {
        try {
            // Create order with 1 item
            const orderData = {
                items: [
                    { productId: product.id, quantity: 1 }
                ]
            };
            await axios.post('http://localhost:8080/api/orders', orderData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Order placed successfully!');
        } catch (err) {
            alert('Order failed: ' + err.message);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-2xl mb-4">Product Catalog</h2>

            {isAdmin && (
                <form onSubmit={handleAdd} className="mb-8 p-4 bg-white shadow rounded">
                    <h3 className="text-lg font-bold mb-2">Add Product (Admin)</h3>
                    <input className="border p-2 mr-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
                    <input className="border p-2 mr-2" type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
                    <input className="border p-2 mr-2" type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} required />
                    <button className="bg-green-500 text-white px-4 py-2 rounded" type="submit">Add</button>
                </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.map(p => (
                    <div key={p.id} className="bg-white p-4 shadow rounded hover:shadow-lg">
                        <h3 className="font-bold text-lg">{p.name}</h3>
                        <p className="text-gray-600">{p.description}</p>
                        <div className="flex justify-between mt-4 items-center">
                            <span className="text-blue-600 font-bold">${p.price}</span>
                            <span className="text-sm text-gray-500">Stock: {p.stock}</span>
                        </div>
                        {!isAdmin && (
                            <button
                                onClick={() => handleOrder(p)}
                                className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                            >
                                Buy Now
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
