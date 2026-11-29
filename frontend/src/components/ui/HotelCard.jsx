import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HotelCard = ({ hotel }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            className="glass-panel rounded-2xl border border-white/10 shadow-lg hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] transition-all cursor-pointer overflow-hidden group flex flex-col h-full"
            onClick={() => navigate(`/hotels/${hotel._id}`)}
        >
            {/* Image container */}
            <div className="relative h-64 w-full overflow-hidden">
                <img
                    src={hotel.images[0] || 'https://via.placeholder.com/400x300'}
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full flex items-center gap-1 backdrop-blur-md bg-black/40">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-semibold text-white">{hotel.rating}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow relative z-10">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl text-white line-clamp-1">{hotel.name}</h3>
                </div>

                <div className="flex items-center gap-1 text-gray-400 text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">{hotel.location}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                    {hotel.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-gray-300">
                            {amenity}
                        </span>
                    ))}
                    {hotel.amenities.length > 3 && (
                        <span className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-gray-300">
                            +{hotel.amenities.length - 3} more
                        </span>
                    )}
                </div>

                <div className="mt-auto flex justify-between items-end border-t border-white/10 pt-4">
                    <div>
                        <p className="text-xs text-gray-400">Price per night</p>
                        <p className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                            ${hotel.pricePerNight}
                        </p>
                    </div>
                    <button className="bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/50 px-5 py-2 rounded-xl text-sm font-semibold transition-colors duration-300 shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                        Book Now
                    </button>
                </div>
            </div>

        </motion.div>
    );
};

export default HotelCard;
