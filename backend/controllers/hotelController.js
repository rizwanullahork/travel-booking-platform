import Hotel from '../models/Hotel.js';
import { isValidObjectId } from '../utils/helper.js';

// @desc    Get all hotels or search
// @route   GET /api/hotels
// @access  Public
export const getHotels = async (req, res) => {
    try {
        const { location } = req.query;
        const query = {};

        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        const hotels = await Hotel.find(query).sort({ rating: -1 });
        res.json(hotels);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get hotel by ID
// @route   GET /api/hotels/:id
// @access  Public
export const getHotelById = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Hotel not found' });
    }

    try {
        const hotel = await Hotel.findById(req.params.id);
        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }
        res.json(hotel);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a hotel
// @route   POST /api/hotels
// @access  Private/Admin
export const createHotel = async (req, res) => {
    try {
        const hotel = await Hotel.create(req.body);
        res.status(201).json(hotel);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a hotel
// @route   PUT /api/hotels/:id
// @access  Private/Admin
export const updateHotel = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Hotel not found' });
    }

    try {
        const hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }
        res.json(hotel);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a hotel
// @route   DELETE /api/hotels/:id
// @access  Private/Admin
export const deleteHotel = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Hotel not found' });
    }

    try {
        const hotel = await Hotel.findByIdAndDelete(req.params.id);
        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }
        res.json({ message: 'Hotel removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
