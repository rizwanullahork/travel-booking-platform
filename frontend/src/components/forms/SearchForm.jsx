import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaneTakeoff, MapPin, Calendar, Users, Search, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchForm = () => {
    const [activeTab, setActiveTab] = useState('flights');
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');
    const [passengers, setPassengers] = useState(1);
    const [location, setLocation] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const navigate = useNavigate();

    const handleFlightSearch = (e) => {
        e.preventDefault();
        const query = new URLSearchParams();
        if (origin.trim()) query.append('origin', origin.trim());
        if (destination.trim()) query.append('destination', destination.trim());
        if (date) query.append('date', date);
        if (passengers) query.append('passengers', passengers);
        navigate(`/flights?${query.toString()}`);
    };

    const handleHotelSearch = (e) => {
        e.preventDefault();
        const query = new URLSearchParams();
        if (location.trim()) query.append('location', location.trim());
        if (checkIn) query.append('checkIn', checkIn);
        if (checkOut) query.append('checkOut', checkOut);
        navigate(`/hotels?${query.toString()}`);
    };

    return (
        <div className="w-full relative z-10">
            {/* Tabs */}
            <div className="flex gap-2 max-w-fit mx-auto mb-6 bg-white/5 p-1.5 rounded-full backdrop-blur-md border border-white/10">
                <button
                    type="button"
                    onClick={() => setActiveTab('flights')}
                    className={`relative px-6 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'flights' ? 'text-white' : 'text-gray-400 hover:text-white'
                        }`}
                >
                    {activeTab === 'flights' && (
                        <motion.div
                            layoutId="searchTab"
                            className="absolute inset-0 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    <PlaneTakeoff className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Flights</span>
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('hotels')}
                    className={`relative px-6 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'hotels' ? 'text-white' : 'text-gray-400 hover:text-white'
                        }`}
                >
                    {activeTab === 'hotels' && (
                        <motion.div
                            layoutId="searchTab"
                            className="absolute inset-0 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    <Building2 className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Hotels</span>
                </button>
            </div>

            {/* Form Content */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl w-full border border-white/10 shadow-2xl relative overflow-hidden">
                {/* Subtle background glow effect inside the card */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-blue-500/10 blur-3xl rounded-full" />

                <AnimatePresence mode="wait">
                    {activeTab === 'flights' ? (
                        <motion.form
                            key="flights"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            onSubmit={handleFlightSearch}
                            className="relative z-10 flex flex-col md:flex-row gap-4 w-full items-end"
                        >
                            <div className="flex-1 w-full space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">From</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="text"
                                        value={origin}
                                        onChange={(e) => setOrigin(e.target.value)}
                                        placeholder="New York (JFK)"
                                        className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 w-full space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">To</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="text"
                                        value={destination}
                                        onChange={(e) => setDestination(e.target.value)}
                                        placeholder="Dubai (DXB)"
                                        className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 w-full space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10 [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <div className="w-full md:w-32 space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">Passengers</label>
                                <div className="relative">
                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="number"
                                        min="1"
                                        value={passengers}
                                        onChange={(e) => setPassengers(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white p-3.5 px-8 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.7)] group h-[52px]"
                            >
                                <span>Search</span>
                                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </button>
                        </motion.form>
                    ) : (
                        <motion.form
                            key="hotels"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            onSubmit={handleHotelSearch}
                            className="relative z-10 flex flex-col md:flex-row gap-4 w-full items-end"
                        >
                            <div className="flex-[2] w-full space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">Destination</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="text"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="Where do you want to stay?"
                                        className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 w-full space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">Check In</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="date"
                                        value={checkIn}
                                        onChange={(e) => setCheckIn(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10 [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 w-full space-y-1.5">
                                <label className="text-sm text-gray-400 pl-2">Check Out</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="date"
                                        value={checkOut}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                        min={checkIn || undefined}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-white/10 [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white p-3.5 px-8 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.7)] group h-[52px]"
                            >
                                <span>Search</span>
                                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </button>
                        </motion.form>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SearchForm;
