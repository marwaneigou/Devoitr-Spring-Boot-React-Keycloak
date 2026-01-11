import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isLogin, logout, roles }) => {
    const isAdmin = roles.includes('ADMIN');

    return (
        <nav className="bg-blue-600 p-4 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">MicroShop</Link>
                <div className="space-x-4">
                    <Link to="/products" className="hover:text-blue-200">Products</Link>
                    {isLogin && <Link to="/orders" className="hover:text-blue-200">My Orders</Link>}
                    {isLogin ? (
                        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
                    ) : (
                        <span>Please Login</span>
                    )}
                </div>
            </div>
            {isAdmin && <div className="bg-blue-800 text-xs p-1 text-center">Admin Mode</div>}
        </nav>
    );
};

export default Navbar;
