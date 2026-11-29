import React, { useState, useContext } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { CheckCircle2, Plane, Building2, Loader2 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
    const location = useLocation();
    const { state } = location;
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [isProcessing, setIsProcessing] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [error, setError] = useState(null);

    // Redirect cleanly during render if navigated directly without booking state
    if (!state) {
        return <Navigate to="/" replace />;
    }

    const { itemType, flight, hotel, seat, checkIn, checkOut, nights, guests, price } = state;
    const taxesAndFees = Number((price * 0.1).toFixed(2));
    const totalAmount = Number((price + taxesAndFees).toFixed(2));

    const handleConfirm = async () => {
        if (!user) {
            navigate('/login', { state: { from: location.pathname, checkoutState: state } });
            return;
        }

        setIsProcessing(true);
        setError(null);

        try {
            const payload = {
                itemType,
                totalPrice: totalAmount,
                flight: itemType === 'Flight' ? flight._id : undefined,
                hotel: itemType === 'Hotel' ? hotel._id : undefined,
                extras:
                    itemType === 'Flight'
                        ? { seat }
                        : { checkIn, checkOut, nights, guests },
            };

            await axios.post('/api/bookings', payload);
            setIsConfirmed(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to complete booking. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (isConfirmed) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center"
            >
                <CheckCircle2 className="w-24 h-24 text-green-500 mb-6 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                <h1 className="text-4xl font-bold text-white mb-4">Booking Confirmed!</h1>
                <p className="text-gray-400 text-lg mb-8 max-w-md text-center">
                    Your {itemType.toLowerCase()} has been successfully booked and saved to your account.
                </p>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-semibold transition shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                >
                    View Dashboard
                </button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto"
        >
            <h1 className="text-3xl font-bold text-white mb-8 text-center">Review & Checkout</h1>

            {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6 text-sm">
                    {error}
                </div>
            )}

            <div className="glass-panel p-8 rounded-2xl border border-white/10 mb-8 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />

                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-6">
                    <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                        {itemType === 'Flight' ? <Plane className="text-blue-400" /> : <Building2 className="text-blue-400" />}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">{itemType === 'Flight' ? flight.airline : hotel.name}</h2>
                        <p className="text-gray-400">{itemType === 'Flight' ? flight.flightNumber : hotel.location}</p>
                    </div>
                </div>

                <div className="space-y-4 mb-6">
                    {itemType === 'Flight' && (
                        <>
                            <div className="flex justify-between text-gray-300">
                                <span>Route</span>
                                <span className="font-medium text-white">{flight.origin} → {flight.destination}</span>
                            </div>
                            <div className="flex justify-between text-gray-300">
                                <span>Departure</span>
                                <span className="font-medium text-white">{new Date(flight.departureTime).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-300">
                                <span>Selected Seat</span>
                                <span className="font-medium text-white bg-white/10 px-2 py-0.5 rounded text-sm">{seat}</span>
                            </div>
                        </>
                    )}
                    {itemType === 'Hotel' && (
                        <>
                            <div className="flex justify-between text-gray-300">
                                <span>Check In</span>
                                <span className="font-medium text-white">{checkIn}</span>
                            </div>
                            <div className="flex justify-between text-gray-300">
                                <span>Check Out</span>
                                <span className="font-medium text-white">{checkOut}</span>
                            </div>
                            <div className="flex justify-between text-gray-300">
                                <span>Stay Duration</span>
                                <span className="font-medium text-white">{nights} {nights === 1 ? 'night' : 'nights'} · {guests || 1} {guests === 1 ? 'guest' : 'guests'}</span>
                            </div>
                        </>
                    )}
                </div>

                <div className="border-t border-white/10 pt-6 mt-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">Subtotal</span>
                        <span className="text-white">${price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-gray-400">Taxes & Fees (10%)</span>
                        <span className="text-white">${taxesAndFees.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <span className="text-xl font-bold text-white">Total</span>
                        <span className="text-4xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                            ${totalAmount.toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            <button
                onClick={handleConfirm}
                disabled={isProcessing}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] disabled:opacity-60"
            >
                {isProcessing ? (
                    <>
                        <Loader2 className="w-6 h-6 animate-spin" /> Processing Booking...
                    </>
                ) : user ? 'Confirm Booking' : 'Log In to Confirm Booking'}
            </button>
        </motion.div>
    );
};

export default Checkout;
