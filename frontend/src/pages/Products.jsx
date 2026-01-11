import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Products = ({ token, roles }) => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    // Form State
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');

    // Edit State
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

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

    // --- Admin: Create / Update ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAdmin) return;

        const productData = { name, price: parseFloat(price), stock: parseInt(stock), description: 'Desc' };

        try {
            if (isEditing) {
                // Update
                await axios.put(`http://localhost:8080/api/products/${editId}`, productData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setIsEditing(false);
                setEditId(null);
            } else {
                // Create
                await axios.post('http://localhost:8080/api/products', productData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            fetchProducts();
            setName(''); setPrice(''); setStock('');
        } catch (err) {
            alert('Error saving product: ' + err.message);
        }
    };

    const handleEdit = (p) => {
        setName(p.name);
        setPrice(p.price);
        setStock(p.stock);
        setIsEditing(true);
        setEditId(p.id);
    };

    const handleDelete = async (id) => {
        if (!isAdmin || !window.confirm('Are you sure?')) return;
        try {
            await axios.delete(`http://localhost:8080/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchProducts();
        } catch (err) {
            alert('Error deleting');
        }
    };

    // --- Client: Cart & Checkout ---
    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.productId === product.id);
            if (existing) {
                return prev.map(item =>
                    item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
        });
    };

    const checkout = async () => {
        if (cart.length === 0) return;
        try {
            const orderData = { items: cart.map(({ productId, quantity }) => ({ productId, quantity })) };
            await axios.post('http://localhost:8080/api/orders', orderData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Order placed successfully!');
            setCart([]);
        } catch (err) {
            alert('Order failed: ' + err.message);
        }
    };

    return (
        <div className="p-4 flex gap-4">
            {/* Main Content */}
            <div className="flex-1">
                <h2 className="text-2xl mb-4">Product Catalog</h2>

                {isAdmin && (
                    <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white shadow rounded border-t-4 border-blue-500">
                        <h3 className="text-lg font-bold mb-2">{isEditing ? 'Edit Product' : 'Add Product'} (Admin)</h3>
                        <div className="flex gap-2">
                            <input className="border p-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
                            <input className="border p-2" type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
                            <input className="border p-2" type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} required />
                            <button className={`px-4 py-2 rounded text-white ${isEditing ? 'bg-orange-500' : 'bg-green-500'}`} type="submit">
                                {isEditing ? 'Update' : 'Add'}
                            </button>
                            {isEditing && <button type="button" onClick={() => { setIsEditing(false); setName(''); setPrice(''); setStock(''); }} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>}
                        </div>
                    </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map(p => (
                        <div key={p.id} className="bg-white p-4 shadow rounded hover:shadow-lg flex flex-col justify-between">
                            <div>
                                <h3 className="font-bold text-lg">{p.name}</h3>
                                <p className="text-gray-600">{p.description}</p>
                                <div className="flex justify-between mt-2 items-center">
                                    <span className="text-blue-600 font-bold">${p.price}</span>
                                    <span className="text-sm text-gray-500">Stock: {p.stock}</span>
                                </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                                {isAdmin ? (
                                    <>
                                        <button onClick={() => handleEdit(p)} className="flex-1 bg-orange-400 text-white py-1 rounded hover:bg-orange-500">Edit</button>
                                        <button onClick={() => handleDelete(p.id)} className="flex-1 bg-red-500 text-white py-1 rounded hover:bg-red-600">Delete</button>
                                    </>
                                ) : (
                                    <button onClick={() => addToCart(p)} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                                        Add to Cart
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Cart Sidebar (Client Only) */}
            {!isAdmin && cart.length > 0 && (
                <div className="w-80 bg-white p-4 shadow-xl rounded h-fit sticky top-4">
                    <h3 className="text-xl font-bold mb-4 border-b pb-2">Your Cart</h3>
                    <ul className="space-y-4 mb-4">
                        {cart.map(item => (
                            <li key={item.productId} className="flex justify-between items-center">
                                <div>
                                    <span className="font-bold block">{item.name}</span>
                                    <span className="text-sm text-gray-500">${item.price} x {item.quantity}</span>
                                </div>
                                <span className="font-bold">${item.price * item.quantity}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="border-t pt-4">
                        <div className="flex justify-between font-bold text-lg mb-4">
                            <span>Total:</span>
                            <span>${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
                        </div>
                        <button onClick={checkout} className="w-full bg-green-600 text-white py-3 rounded font-bold hover:bg-green-700 shadow-lg">
                            Checkout ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                        </button>
                        <button onClick={() => setCart([])} className="w-full mt-2 text-red-500 text-sm hover:underline">
                            Clear Cart
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};


export default Products;
