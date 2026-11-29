import React from 'react';
import { motion } from 'framer-motion';
import { Clock, PlaneTakeoff, PlaneLanding } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FlightCard = ({ flight }) => {
    const navigate = useNavigate();

    const formatTime = (dateString) => {
        return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const calculateDuration = (start, end) => {
        const diffMs = new Date(end) - new Date(start);
        const hours = Math.floor(diffMs / 3600000);
        const minutes = Math.floor((diffMs % 3600000) / 60000);
        return `${hours}h ${minutes}m`;
    };

    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            className="glass-panel p-6 rounded-2xl border border-white/10 shadow-lg hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] transition-all cursor-pointer relative overflow-hidden group"
            onClick={() => navigate(`/flights/${flight._id}`)}
        >
            {/* Decorative gradient blur */}
            <div className="absolute -inset-x-0 -top-full h-full bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">

                {/* Airline Info */}
                <div className="flex items-center gap-4 w-full md:w-1/4">
                    <div className="w-16 h-16 bg-white rounded-full p-2 flex items-center justify-center shadow-inner">
                        <img src={flight.airlineLogo} alt={flight.airline} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-white">{flight.airline}</h3>
                        <p className="text-sm text-gray-400">{flight.flightNumber}</p>
                    </div>
                </div>

                {/* Flight Timing & Route */}
                <div className="flex-1 flex items-center justify-center gap-6 w-full">
                    <div className="text-right">
                        <p className="text-2xl font-bold text-white">{formatTime(flight.departureTime)}</p>
                        <p className="text-sm text-gray-400">{flight.origin.split(' ')[0]}</p>
                    </div>

                    <div className="flex flex-col items-center px-4 w-32 sm:w-48">
                        <span className="text-xs text-blue-400 mb-1 font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {calculateDuration(flight.departureTime, flight.arrivalTime)}
                        </span>
                        <div className="w-full relative flex items-center justify-center">
                            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gray-500 to-transparent absolute" />
                            <PlaneTakeoff className="w-5 h-5 text-gray-400 bg-[#162032] px-1 z-10" />
                        </div>
                        <span className="text-xs text-gray-500 mt-1">Direct</span>
                    </div>

                    <div className="text-left">
                        <p className="text-2xl font-bold text-white">{formatTime(flight.arrivalTime)}</p>
                        <p className="text-sm text-gray-400">{flight.destination.split(' ')[0]}</p>
                    </div>
                </div>

                {/* Price & Action */}
                <div className="w-full md:w-1/5 flex flex-col md:items-end justify-center border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 pl-0 md:pl-6">
                    <p className="text-xs text-gray-400 mb-1">Price per adult</p>
                    <p className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                        ${flight.price}
                    </p>
                    <button className="mt-3 w-full bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/50 py-2 rounded-xl text-sm font-semibold transition-colors duration-300 shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                        Select Flight
                    </button>
                </div>

            </div>
        </motion.div>
    );
};

export default FlightCard;
