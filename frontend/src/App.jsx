import React from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import FlightResults from './pages/FlightResults';
import HotelResults from './pages/HotelResults';
import FlightDetails from './pages/FlightDetails';
import HotelDetails from './pages/HotelDetails';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import { AuthProvider } from './context/AuthContext';

function App() {
    const location = useLocation();

    return (
        <AuthProvider>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<Home />} />
                            <Route path="/flights" element={<FlightResults />} />
                            <Route path="/flights/:id" element={<FlightDetails />} />
                            <Route path="/hotels" element={<HotelResults />} />
                            <Route path="/hotels/:id" element={<HotelDetails />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/admin" element={<Admin />} />
                            <Route
                                path="*"
                                element={
                                    <div className="pt-36 pb-16 px-4 text-center">
                                        <h1 className="text-5xl font-bold text-white mb-4">404</h1>
                                        <p className="text-gray-400 mb-6">The page you are looking for does not exist.</p>
                                        <Link
                                            to="/"
                                            className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full font-medium transition"
                                        >
                                            Go Home
                                        </Link>
                                    </div>
                                }
                            />
                        </Routes>
                    </AnimatePresence>
                </main>
                <Footer />
            </div>
        </AuthProvider>
    );
}

export default App;
