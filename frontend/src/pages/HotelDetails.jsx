import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, MapPin, Star, Calendar, Users, Check } from 'lucide-react';

const getDefaultDates = (paramCheckIn, paramCheckOut) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 2);

    return {
        checkIn: paramCheckIn || tomorrow.toISOString().split('T')[0],
        checkOut: paramCheckOut || dayAfter.toISOString().split('T')[0],
    };
};

const HotelDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const defaults = getDefaultDates(searchParams.get('checkIn'), searchParams.get('checkOut'));

    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [checkIn, setCheckIn] = useState(defaults.checkIn);
    const [checkOut, setCheckOut] = useState(defaults.checkOut);
    const [guests, setGuests] = useState(1);

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(`/api/hotels/${id}`);
                setHotel(data);
            } catch (err) {
                setError(err.response?.data?.message || 'Hotel not found');
            } finally {
                setLoading(false);
            }
        };
        fetchHotel();
    }, [id]);

    const calculateNights = () => {
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 1;
    };

    const nights = calculateNights();
    const totalRoomPrice = hotel ? hotel.pricePerNight * nights : 0;

    const handleBookNow = () => {
        if (!hotel) return;
        navigate('/checkout', {
            state: {
                itemType: 'Hotel',
                hotel,
                checkIn,
                checkOut,
                nights,
                guests,
                price: totalRoomPrice,
            },
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-32 flex justify-center items-center">
                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
            </div>
        );
    }

    if (error || !hotel) {
        return (
            <div className="min-h-screen pt-32 px-4 text-center">
                <p className="text-xl text-red-400 mb-4">{error || 'Hotel not found'}</p>
                <button
                    onClick={() => navigate('/hotels')}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-medium transition"
                >
                    Back to Hotels
                </button>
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
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
            >
                <ArrowLeft className="w-5 h-5" /> Back to results
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left/Main Col: Hotel Overview */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden">
                        <div className="relative h-72 sm:h-96 w-full">
                            <img
                                src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop'}
                                alt={hotel.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap justify-between items-end gap-4">
                                <div>
                                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{hotel.name}</h1>
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <MapPin className="w-4 h-4 text-blue-400" />
                                        <span>{hotel.location}</span>
                                    </div>
                                </div>
                                <div className="glass px-4 py-2 rounded-full flex items-center gap-1.5 bg-black/50">
                                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                    <span className="font-semibold text-white">{hotel.rating}</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8 space-y-6">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-3">About this property</h2>
                                <p className="text-gray-300 leading-relaxed">{hotel.description}</p>
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-white mb-3">Amenities</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {hotel.amenities?.map((amenity, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-200"
                                        >
                                            <Check className="w-4 h-4 text-blue-400 shrink-0" />
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Col: Booking Card */}
                <div className="lg:col-span-1">
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 sticky top-24 space-y-6">
                        <div className="flex justify-between items-end border-b border-white/10 pb-4">
                            <div>
                                <p className="text-sm text-gray-400">Price per night</p>
                                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                                    ${hotel.pricePerNight}
                                </p>
                            </div>
                            <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full">
                                Available
                            </span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1.5">Check In</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                    <input
                                        type="date"
                                        value={checkIn}
                                        onChange={(e) => setCheckIn(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2.5 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1.5">Check Out</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                    <input
                                        type="date"
                                        value={checkOut}
                                        min={checkIn}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2.5 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1.5">Guests</label>
                                <div className="relative">
                                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                    <input
                                        type="number"
                                        min="1"
                                        max="10"
                                        value={guests}
                                        onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2.5 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-white/10 pt-4 space-y-2">
                            <div className="flex justify-between text-sm text-gray-300">
                                <span>${hotel.pricePerNight} × {nights} {nights === 1 ? 'night' : 'nights'}</span>
                                <span>${totalRoomPrice}</span>
                            </div>
                            <div className="flex justify-between items-end pt-2">
                                <span className="font-semibold text-white">Room Total</span>
                                <span className="text-2xl font-bold text-white">${totalRoomPrice}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleBookNow}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-semibold transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
                        >
                            Reserve Stay
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default HotelDetails;
