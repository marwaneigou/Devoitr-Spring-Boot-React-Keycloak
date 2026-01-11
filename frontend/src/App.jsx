import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Orders from './pages/Orders';

function App() {
    const { isLogin, token, roles, logout } = useAuth();

    if (!isLogin) return <div className="flex h-screen items-center justify-center text-xl">Connecting to Security Server...</div>;

    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <Navbar isLogin={!!token} logout={logout} roles={roles} />
                <div className="container mx-auto p-4">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products token={token} roles={roles} />} />
                        <Route path="/orders" element={token ? <Orders token={token} /> : <Navigate to="/" />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;
