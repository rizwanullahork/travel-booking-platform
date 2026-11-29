import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import FlightCard from '../components/ui/FlightCard';
import { Loader2 } from 'lucide-react';

const FlightResults = () => {
    const [searchParams] = useSearchParams();
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFlights = async () => {
            try {
                setLoading(true);
                const origin = searchParams.get('origin');
                const destination = searchParams.get('destination');
                const date = searchParams.get('date');

                const params = new URLSearchParams();
                if (origin) params.append('origin', origin);
                if (destination) params.append('destination', destination);
                if (date) params.append('date', date);

                const { data } = await axios.get(`/api/flights?${params.toString()}`);
                setFlights(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFlights();
    }, [searchParams]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Flight Results</h1>
                <p className="text-gray-400">
                    Showing results
                    {searchParams.get('origin') && ` from ${searchParams.get('origin')}`}
                    {searchParams.get('destination') && ` to ${searchParams.get('destination')}`}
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
            ) : flights.length === 0 ? (
                <div className="glass-panel p-12 text-center rounded-2xl border border-white/10">
                    <h2 className="text-xl font-semibold mb-2">No flights found</h2>
                    <p className="text-gray-400">Try adjusting your search criteria.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {flights.map(flight => (
                        <FlightCard key={flight._id} flight={flight} />
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default FlightResults;
