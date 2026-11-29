import React, { useState, useEffect, useContext, useCallback } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Loader2, Plus, Plane, Building2, CreditCard, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const INITIAL_FLIGHT_FORM = {
    airline: '',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Emirates_logo.svg',
    flightNumber: '',
    origin: '',
    destination: '',
    departureTime: '',
    arrivalTime: '',
    price: '',
    totalSeats: 150,
};

const INITIAL_HOTEL_FORM = {
    name: '',
    location: '',
    description: '',
    rating: 4.5,
    pricePerNight: '',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop',
    amenities: 'Free WiFi, Pool, Spa',
};

const Admin = () => {
    const { user, loading: authLoading } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('bookings');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [flightForm, setFlightForm] = useState(INITIAL_FLIGHT_FORM);
    const [hotelForm, setHotelForm] = useState(INITIAL_HOTEL_FORM);
    const navigate = useNavigate();

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            let endpoint = '/api/bookings';
            if (activeTab === 'flights') endpoint = '/api/flights';
            if (activeTab === 'hotels') endpoint = '/api/hotels';

            const response = await axios.get(endpoint);
            setData(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Error fetching admin data');
        } finally {
            setLoading(false);
        }
    }, [activeTab]);

    useEffect(() => {
        if (authLoading) return;

        if (!user || !user.isAdmin) {
            navigate('/login');
            return;
        }

        fetchData();
    }, [user, authLoading, navigate, fetchData]);

    const handleUpdateBookingStatus = async (id, status) => {
        try {
            await axios.put(`/api/bookings/${id}/status`, { status });
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update status');
        }
    };

    const handleDeleteItem = async (id) => {
        const endpoint = activeTab === 'flights' ? `/api/flights/${id}` : `/api/hotels/${id}`;
        try {
            await axios.delete(endpoint);
            setData((prev) => prev.filter((item) => item._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete item');
        }
    };

    const handleCreateSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            if (activeTab === 'flights') {
                const seats = Number(flightForm.totalSeats) || 150;
                await axios.post('/api/flights', {
                    ...flightForm,
                    price: Number(flightForm.price),
                    totalSeats: seats,
                    availableSeats: seats,
                });
                setFlightForm(INITIAL_FLIGHT_FORM);
            } else if (activeTab === 'hotels') {
                await axios.post('/api/hotels', {
                    name: hotelForm.name,
                    location: hotelForm.location,
                    description: hotelForm.description,
                    rating: Number(hotelForm.rating) || 4.5,
                    pricePerNight: Number(hotelForm.pricePerNight),
                    images: hotelForm.imageUrl ? [hotelForm.imageUrl] : [],
                    amenities: hotelForm.amenities
                        .split(',')
                        .map((a) => a.trim())
                        .filter(Boolean),
                });
                setHotelForm(INITIAL_HOTEL_FORM);
            }
            setModalOpen(false);
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create record');
        } finally {
            setSubmitting(false);
        }
    };

    if (authLoading || (loading && data.length === 0)) {
        return (
            <div className="min-h-screen pt-32 flex justify-center items-center">
                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8 mt-5">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                    <p className="text-gray-400">Manage all platform data and bookings.</p>
                </div>
                {activeTab !== 'bookings' && (
                    <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                    >
                        <Plus className="w-5 h-5" /> Add {activeTab === 'flights' ? 'Flight' : 'Hotel'}
                    </button>
                )}
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6 text-sm">
                    {error}
                </div>
            )}

            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl whitespace-nowrap transition-colors ${activeTab === 'bookings' ? 'bg-white/10 text-white border border-white/20' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'}`}
                >
                    <CreditCard className="w-5 h-5" /> All Bookings
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('flights')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl whitespace-nowrap transition-colors ${activeTab === 'flights' ? 'bg-white/10 text-white border border-white/20' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'}`}
                >
                    <Plane className="w-5 h-5" /> Flights
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('hotels')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl whitespace-nowrap transition-colors ${activeTab === 'hotels' ? 'bg-white/10 text-white border border-white/20' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'}`}
                >
                    <Building2 className="w-5 h-5" /> Hotels
                </button>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/10 overflow-hidden">
                {loading ? (
                    <div className="flex justify-center items-center h-32">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-white/5 text-gray-400 uppercase">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-xl font-medium">ID / Reference</th>
                                    {activeTab === 'bookings' && <th className="px-6 py-4 font-medium">User</th>}
                                    {activeTab === 'bookings' && <th className="px-6 py-4 font-medium">Total Price</th>}
                                    {activeTab !== 'bookings' && <th className="px-6 py-4 font-medium">Name / Info</th>}
                                    <th className="px-6 py-4 font-medium">Status / Details</th>
                                    <th className="px-6 py-4 rounded-tr-xl font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No data found</td>
                                    </tr>
                                ) : (
                                    data.map((item) => (
                                        <tr key={item._id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4 font-mono text-xs">{item._id}</td>

                                            {activeTab === 'bookings' && (
                                                <>
                                                    <td className="px-6 py-4">{item.user?.name || 'Unknown'}</td>
                                                    <td className="px-6 py-4 font-bold text-white">${item.totalPrice}</td>
                                                    <td className="px-6 py-4">
                                                        <select
                                                            value={item.status}
                                                            onChange={(e) => handleUpdateBookingStatus(item._id, e.target.value)}
                                                            className={`bg-transparent border rounded px-2 py-1 text-xs font-semibold focus:outline-none ${item.status === 'Confirmed'
                                                                    ? 'text-green-400 border-green-500/50'
                                                                    : item.status === 'Cancelled'
                                                                        ? 'text-red-400 border-red-500/50'
                                                                        : 'text-yellow-400 border-yellow-500/50'
                                                                }`}
                                                        >
                                                            <option value="Confirmed" className="bg-slate-900 text-green-400">Confirmed</option>
                                                            <option value="Pending" className="bg-slate-900 text-yellow-400">Pending</option>
                                                            <option value="Cancelled" className="bg-slate-900 text-red-400">Cancelled</option>
                                                        </select>
                                                    </td>
                                                    <td className="px-6 py-4 text-xs text-gray-400">{item.itemType}</td>
                                                </>
                                            )}

                                            {activeTab === 'flights' && (
                                                <>
                                                    <td className="px-6 py-4 font-medium">{item.airline} ({item.flightNumber})</td>
                                                    <td className="px-6 py-4">{item.availableSeats} / {item.totalSeats} Seats · ${item.price}</td>
                                                    <td className="px-6 py-4">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteItem(item._id)}
                                                            className="text-red-400 hover:text-red-300 font-medium inline-flex items-center gap-1"
                                                        >
                                                            <Trash2 className="w-4 h-4" /> Delete
                                                        </button>
                                                    </td>
                                                </>
                                            )}

                                            {activeTab === 'hotels' && (
                                                <>
                                                    <td className="px-6 py-4 font-medium">{item.name}</td>
                                                    <td className="px-6 py-4">{item.location} · ${item.pricePerNight}/night</td>
                                                    <td className="px-6 py-4">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteItem(item._id)}
                                                            className="text-red-400 hover:text-red-300 font-medium inline-flex items-center gap-1"
                                                        >
                                                            <Trash2 className="w-4 h-4" /> Delete
                                                        </button>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-panel rounded-2xl border border-white/10 w-full max-w-lg p-6 relative">
                        <button
                            type="button"
                            onClick={() => setModalOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h2 className="text-xl font-bold text-white mb-4">
                            Add New {activeTab === 'flights' ? 'Flight' : 'Hotel'}
                        </h2>

                        <form onSubmit={handleCreateSubmit} className="space-y-4">
                            {activeTab === 'flights' ? (
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Airline (e.g. Emirates)"
                                            value={flightForm.airline}
                                            onChange={(e) => setFlightForm({ ...flightForm, airline: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Flight No. (e.g. EK404)"
                                            value={flightForm.flightNumber}
                                            onChange={(e) => setFlightForm({ ...flightForm, flightNumber: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Origin (e.g. Dubai (DXB))"
                                            value={flightForm.origin}
                                            onChange={(e) => setFlightForm({ ...flightForm, origin: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Destination (e.g. London (LHR))"
                                            value={flightForm.destination}
                                            onChange={(e) => setFlightForm({ ...flightForm, destination: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs text-gray-400">Departure</label>
                                            <input
                                                type="datetime-local"
                                                required
                                                value={flightForm.departureTime}
                                                onChange={(e) => setFlightForm({ ...flightForm, departureTime: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white [color-scheme:dark]"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-400">Arrival</label>
                                            <input
                                                type="datetime-local"
                                                required
                                                value={flightForm.arrivalTime}
                                                onChange={(e) => setFlightForm({ ...flightForm, arrivalTime: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="number"
                                            required
                                            min="1"
                                            placeholder="Price ($)"
                                            value={flightForm.price}
                                            onChange={(e) => setFlightForm({ ...flightForm, price: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                        <input
                                            type="number"
                                            required
                                            min="1"
                                            placeholder="Total Seats"
                                            value={flightForm.totalSeats}
                                            onChange={(e) => setFlightForm({ ...flightForm, totalSeats: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Hotel Name"
                                        value={hotelForm.name}
                                        onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                    />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Location (e.g. Paris, France)"
                                        value={hotelForm.location}
                                        onChange={(e) => setHotelForm({ ...hotelForm, location: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                    />
                                    <textarea
                                        required
                                        rows="3"
                                        placeholder="Description"
                                        value={hotelForm.description}
                                        onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="number"
                                            required
                                            min="1"
                                            placeholder="Price per Night ($)"
                                            value={hotelForm.pricePerNight}
                                            onChange={(e) => setHotelForm({ ...hotelForm, pricePerNight: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                        <input
                                            type="number"
                                            step="0.1"
                                            min="1"
                                            max="5"
                                            placeholder="Rating (1-5)"
                                            value={hotelForm.rating}
                                            onChange={(e) => setHotelForm({ ...hotelForm, rating: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Amenities (comma-separated)"
                                        value={hotelForm.amenities}
                                        onChange={(e) => setHotelForm({ ...hotelForm, amenities: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                                    />
                                </>
                            )}

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl font-semibold transition disabled:opacity-50"
                            >
                                {submitting ? 'Saving...' : 'Save'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default Admin;
