import express from 'express';
import mongoose from 'mongoose';
import Flight from '../models/Flight.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/flights
// @desc    Get all flights or search via query params
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { origin, destination, date } = req.query;
        const query = {};

        if (origin) {
            query.origin = { $regex: origin, $options: 'i' };
        }
        if (destination) {
            query.destination = { $regex: destination, $options: 'i' };
        }
        if (date) {
            const targetDate = new Date(`${date}T00:00:00.000Z`);
            if (Number.isNaN(targetDate.getTime())) {
                return res.status(400).json({ message: 'Invalid date format' });
            }
            const nextDate = new Date(targetDate);
            nextDate.setUTCDate(nextDate.getUTCDate() + 1);

            query.departureTime = {
                $gte: targetDate,
                $lt: nextDate,
            };
        }

        const flights = await Flight.find(query).sort({ departureTime: 1 });
        res.json(flights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/flights/:id
// @desc    Get flight by ID
// @access  Public
router.get('/:id', async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ message: 'Flight not found' });
    }

    try {
        const flight = await Flight.findById(req.params.id);
        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }
        res.json(flight);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/flights
// @desc    Create a flight
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const flight = await Flight.create(req.body);
        res.status(201).json(flight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/flights/:id
// @desc    Update a flight
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ message: 'Flight not found' });
    }

    try {
        const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }
        res.json(flight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/flights/:id
// @desc    Delete a flight
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ message: 'Flight not found' });
    }

    try {
        const flight = await Flight.findByIdAndDelete(req.params.id);
        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }
        res.json({ message: 'Flight removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
