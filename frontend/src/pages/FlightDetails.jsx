import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft } from 'lucide-react';

const FlightDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [flight, setFlight] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSeat, setSelectedSeat] = useState(null);

    // Generate 60 seats (10 rows, 6 seats each) and merge with real booked seats
    const rows = 10;
    const [occupiedSeats, setOccupiedSeats] = useState(new Set());

    useEffect(() => {
        const fetchFlightAndSeats = async () => {
            try {
                const [flightRes, seatsRes] = await Promise.all([
                    axios.get(`/api/flights/${id}`),
                    axios.get(`/api/bookings/flight/${id}/seats`),
                ]);
                setFlight(flightRes.data);
                setOccupiedSeats(new Set(seatsRes.data.bookedSeats || []));
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchFlightAndSeats();
    }, [id]);

    const getSeatLetter = (colIndex) => {
        return String.fromCharCode(65 + colIndex); // A, B, C...
    };

    const formatSeatLabel = (rowIndex, colIndex) => {
        return `${rowIndex + 1}${getSeatLetter(colIndex)}`;
    };

    const handleSeatClick = (seatLabel) => {
        if (occupiedSeats.has(seatLabel)) return;

        if (selectedSeat === seatLabel) {
            setSelectedSeat(null);
        } else {
            setSelectedSeat(seatLabel);
        }
    };

    const handleContinue = () => {
        if (selectedSeat && flight && flight.availableSeats > 0) {
            navigate('/checkout', {
                state: {
                    itemType: 'Flight',
                    flight,
                    seat: selectedSeat,
                    price: flight.price,
                },
            });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-32 flex justify-center items-center">
                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
            </div>
        );
    }

    if (!flight) return <div className="min-h-screen pt-32 text-center">Flight not found</div>;

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="min-h-screen pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-5 h-5" /> Back to results
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Col: Flight Details & Checkout Button */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-panel p-6 rounded-2xl border border-white/10">
                        <h2 className="text-xl font-bold mb-4 border-b border-white/10 pb-4">Flight Summary</h2>
                        <div className="flex items-center gap-4 mb-6">
                            <img src={flight.airlineLogo} alt={flight.airline} className="w-12 h-12 bg-white rounded-full p-1" />
                            <div>
                                <p className="font-semibold">{flight.airline}</p>
                                <p className="text-sm text-gray-400">{flight.flightNumber}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-400">From</span>
                                <span className="font-medium text-right">{flight.origin}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">To</span>
                                <span className="font-medium text-right">{flight.destination}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Departure</span>
                                <span className="font-medium text-right">{new Date(flight.departureTime).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Available Seats</span>
                                <span className="font-medium text-right">{flight.availableSeats} / {flight.totalSeats}</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10">
                            <div className="flex justify-between items-end mb-6">
                                <span className="text-lg text-gray-300">Total Price</span>
                                <span className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                                    ${flight.price}
                                </span>
                            </div>

                            <button
                                onClick={handleContinue}
                                disabled={!selectedSeat || flight.availableSeats <= 0}
                                className={`w-full py-3 rounded-xl font-semibold transition-all shadow-lg ${selectedSeat && flight.availableSeats > 0
                                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                                        : 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                {flight.availableSeats <= 0
                                    ? 'Flight Sold Out'
                                    : selectedSeat
                                        ? `Continue with Seat ${selectedSeat}`
                                        : 'Select a seat to continue'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Col: Seat Map */}
                <div className="lg:col-span-2 glass-panel p-8 rounded-2xl border border-white/10 overflow-x-auto">
                    <h2 className="text-2xl font-bold mb-8 text-center">Select Your Seat</h2>

                    <div className="flex justify-center gap-8 mb-8 text-sm">
                        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-sm bg-blue-600"></div> Selected</div>
                        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-sm bg-white/10 border border-white/20"></div> Available</div>
                        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-sm bg-gray-800 text-gray-600 flex items-center justify-center text-[10px]">X</div> Occupied</div>
                    </div>

                    <div className="min-w-max flex flex-col items-center">
                        {/* Front of plane indicator */}
                        <div className="w-full flex justify-center mb-10">
                            <div className="w-32 h-20 border-t-4 border-x-4 border-white/10 rounded-t-full flex items-center justify-center">
                                <span className="text-gray-500 text-sm mt-4">Front</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            {Array.from({ length: rows }).map((_, rowIndex) => (
                                <div key={rowIndex} className="flex gap-4 items-center">
                                    <div className="w-6 text-center text-gray-500 text-sm font-medium">{rowIndex + 1}</div>

                                    {/* Left grouped seats (ABC) */}
                                    <div className="flex gap-2">
                                        {Array.from({ length: 3 }).map((_, colIndex) => {
                                            const seatId = formatSeatLabel(rowIndex, colIndex);
                                            const isOccupied = occupiedSeats.has(seatId);
                                            const isSelected = selectedSeat === seatId;

                                            return (
                                                <button
                                                    key={seatId}
                                                    disabled={isOccupied}
                                                    onClick={() => handleSeatClick(seatId)}
                                                    className={`w-10 h-10 rounded-t-lg rounded-b-sm font-semibold text-xs transition-all flex items-center justify-center relative ${isOccupied
                                                            ? 'bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-700'
                                                            : isSelected
                                                                ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.8)] border border-blue-400'
                                                                : 'bg-white/5 border border-white/20 text-gray-300 hover:bg-white/15'
                                                        }`}
                                                >
                                                    {isOccupied ? 'X' : getSeatLetter(colIndex)}
                                                    {isSelected && <div className="absolute top-1 w-6 h-1 bg-white/30 rounded-full" />}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Aisle */}
                                    <div className="w-8 h-full"></div>

                                    {/* Right grouped seats (DEF) */}
                                    <div className="flex gap-2">
                                        {Array.from({ length: 3 }).map((_, colIndex) => {
                                            const actualColIndex = colIndex + 3;
                                            const seatId = formatSeatLabel(rowIndex, actualColIndex);
                                            const isOccupied = occupiedSeats.has(seatId);
                                            const isSelected = selectedSeat === seatId;

                                            return (
                                                <button
                                                    key={seatId}
                                                    disabled={isOccupied}
                                                    onClick={() => handleSeatClick(seatId)}
                                                    className={`w-10 h-10 rounded-t-lg rounded-b-sm font-semibold text-xs transition-all flex items-center justify-center relative ${isOccupied
                                                            ? 'bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-700'
                                                            : isSelected
                                                                ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.8)] border border-blue-400'
                                                                : 'bg-white/5 border border-white/20 text-gray-300 hover:bg-white/15'
                                                        }`}
                                                >
                                                    {isOccupied ? 'X' : getSeatLetter(actualColIndex)}
                                                    {isSelected && <div className="absolute top-1 w-6 h-1 bg-white/30 rounded-full" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </motion.div>
    );
};

export default FlightDetails;
