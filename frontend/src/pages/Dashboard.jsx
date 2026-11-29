import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Loader2, Plane, Building2, Calendar, CreditCard, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const getStatusBadgeClasses = (status) => {
    if (status === 'Confirmed') {
        return {
            bar: 'bg-green-500',
            pill: 'bg-green-500/10 text-green-400 border-green-500/20',
        };
    }
    if (status === 'Cancelled') {
        return {
            bar: 'bg-red-500',
            pill: 'bg-red-500/10 text-red-400 border-red-500/20',
        };
    }
    return {
        bar: 'bg-yellow-500',
        pill: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    };
};

const Dashboard = () => {
    const { user, loading: authLoading } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cancellingId, setCancellingId] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (authLoading) return;

        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const { data } = await axios.get('/api/bookings/my');
                setBookings(data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load bookings');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user, authLoading, navigate]);

    const handleCancelBooking = async (bookingId) => {
        setCancellingId(bookingId);
        setError(null);
        try {
            const { data } = await axios.put(`/api/bookings/${bookingId}/cancel`);
            setBookings((prev) =>
                prev.map((b) => (b._id === bookingId ? { ...b, status: data.status } : b))
            );
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to cancel booking');
        } finally {
            setCancellingId(null);
        }
    };

    if (authLoading || loading) {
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
            className="min-h-screen pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-white mb-2">Welcome, {user?.name}</h1>
                <p className="text-gray-400">Manage your upcoming trips and booking history.</p>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6 text-sm">
                    {error}
                </div>
            )}

            <h2 className="text-2xl font-bold text-white mb-6">Your Bookings</h2>

            {bookings.length === 0 ? (
                <div className="glass-panel text-center p-12 rounded-3xl border border-white/10">
                    <Plane className="w-16 h-16 text-gray-500 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-semibold mb-2">No active bookings</h3>
                    <p className="text-gray-400 mb-6">Looks like you haven't booked any trips yet.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-medium transition shadow-lg"
                    >
                        Start Exploring
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookings.map((booking) => {
                        const badge = getStatusBadgeClasses(booking.status);
                        return (
                            <motion.div
                                key={booking._id}
                                whileHover={{ y: -5 }}
                                className="glass-panel p-6 rounded-2xl border border-white/10 shadow-lg relative overflow-hidden group flex flex-col"
                            >
                                <div className={`absolute top-0 w-full h-1 left-0 ${badge.bar}`} />

                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                                            {booking.itemType === 'Flight' ? (
                                                <Plane className="w-5 h-5 text-blue-400" />
                                            ) : (
                                                <Building2 className="w-5 h-5 text-blue-400" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white">{booking.itemType}</h3>
                                            <p className="text-xs text-gray-400">Ref: {booking._id.substring(0, 8)}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${badge.pill}`}>
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="space-y-3 mb-6 flex-grow">
                                    {booking.itemType === 'Flight' && booking.flight && (
                                        <>
                                            <h4 className="font-semibold text-lg">
                                                {booking.flight.origin} to {booking.flight.destination}
                                            </h4>
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <Calendar className="w-4 h-4" />
                                                <span>{new Date(booking.flight.departureTime).toLocaleDateString()}</span>
                                            </div>
                                            {booking.extras?.seat && (
                                                <p className="text-xs text-gray-300">
                                                    Seat: <span className="bg-white/10 px-2 py-0.5 rounded font-medium">{booking.extras.seat}</span>
                                                </p>
                                            )}
                                        </>
                                    )}
                                    {booking.itemType === 'Hotel' && booking.hotel && (
                                        <>
                                            <h4 className="font-semibold text-lg line-clamp-1">{booking.hotel.name}</h4>
                                            <p className="text-xs text-gray-400">{booking.hotel.location}</p>
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <Calendar className="w-4 h-4" />
                                                <span>
                                                    {booking.extras?.checkIn && booking.extras?.checkOut
                                                        ? `${booking.extras.checkIn} → ${booking.extras.checkOut}`
                                                        : new Date(booking.bookingDate).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className="border-t border-white/10 pt-4 space-y-3">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2 text-sm text-gray-400">
                                            <CreditCard className="w-4 h-4" />
                                            <span>Total</span>
                                        </div>
                                        <span className="font-bold text-lg text-white">${booking.totalPrice}</span>
                                    </div>

                                    {booking.status !== 'Cancelled' && (
                                        <button
                                            type="button"
                                            disabled={cancellingId === booking._id}
                                            onClick={() => handleCancelBooking(booking._id)}
                                            className="w-full py-2 rounded-xl text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 flex items-center justify-center gap-1.5 transition disabled:opacity-50"
                                        >
                                            <XCircle className="w-3.5 h-3.5" />
                                            {cancellingId === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </motion.div>
    );
};

export default Dashboard;
