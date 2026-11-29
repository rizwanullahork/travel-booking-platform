import express from 'express';
import mongoose from 'mongoose';
import Hotel from '../models/Hotel.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/hotels
// @desc    Get all hotels or search
// @access  Public
router.get('/', async (req, res) => {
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
});

// @route   GET /api/hotels/:id
// @desc    Get hotel by ID
// @access  Public
router.get('/:id', async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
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
});

// @route   POST /api/hotels
// @desc    Create a hotel
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const hotel = await Hotel.create(req.body);
        res.status(201).json(hotel);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/hotels/:id
// @desc    Update a hotel
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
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
});

// @route   DELETE /api/hotels/:id
// @desc    Delete a hotel
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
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
});

export default router;
