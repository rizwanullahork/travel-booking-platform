import Flight from '../models/Flight.js';
import { isValidObjectId } from '../utils/helper.js';

// @desc    Get all flights or search via query params
// @route   GET /api/flights
// @access  Public
export const getFlights = async (req, res) => {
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
};

// @desc    Get flight by ID
// @route   GET /api/flights/:id
// @access  Public
export const getFlightById = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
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
};

// @desc    Create a flight
// @route   POST /api/flights
// @access  Private/Admin
export const createFlight = async (req, res) => {
    try {
        const flight = await Flight.create(req.body);
        res.status(201).json(flight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a flight
// @route   PUT /api/flights/:id
// @access  Private/Admin
export const updateFlight = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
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
};

// @desc    Delete a flight
// @route   DELETE /api/flights/:id
// @access  Private/Admin
export const deleteFlight = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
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
};
