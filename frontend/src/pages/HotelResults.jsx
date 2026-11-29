import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import HotelCard from '../components/ui/HotelCard';
import { Loader2 } from 'lucide-react';

const HotelResults = () => {
    const [searchParams] = useSearchParams();
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                setLoading(true);
                const location = searchParams.get('location');

                const params = new URLSearchParams();
                if (location) params.append('location', location);

                const { data } = await axios.get(`/api/hotels?${params.toString()}`);
                setHotels(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHotels();
    }, [searchParams]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Hotel Results</h1>
                <p className="text-gray-400">
                    {searchParams.get('location') ? `Showing hotels in ${searchParams.get('location')}` : 'Find your perfect stay'}
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
                </div>
            ) : error ? (
                <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl">
                    Error: {error}
                </div>
            ) : hotels.length === 0 ? (
                <div className="glass-panel p-12 text-center rounded-2xl border border-white/10">
                    <h2 className="text-xl font-semibold mb-2">No hotels found</h2>
                    <p className="text-gray-400">Try adjusting your search location.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {hotels.map(hotel => (
                        <HotelCard key={hotel._id} hotel={hotel} />
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default HotelResults;
