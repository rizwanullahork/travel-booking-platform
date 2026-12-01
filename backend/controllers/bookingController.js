import Booking from '../models/Booking.js';
import Flight from '../models/Flight.js';
import Hotel from '../models/Hotel.js';
import { isValidObjectId } from '../utils/helper.js';

const VALID_STATUSES = ['Confirmed', 'Pending', 'Cancelled'];

// @desc    Get booked seats for a flight
// @route   GET /api/bookings/flight/:flightId/seats
// @access  Public
export const getBookedSeats = async (req, res) => {
    if (!isValidObjectId(req.params.flightId)) {
        return res.status(404).json({ message: 'Flight not found' });
    }

    try {
        const bookings = await Booking.find({
            itemType: 'Flight',
            flight: req.params.flightId,
            status: { $ne: 'Cancelled' },
        }).select('extras');

        const bookedSeats = bookings
            .map((b) => b.extras?.seat)
            .filter(Boolean);

        res.json({ bookedSeats });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res) => {
    try {
        const { itemType, flight, hotel, totalPrice, extras } = req.body;

        if (!['Flight', 'Hotel'].includes(itemType)) {
            return res.status(400).json({ message: 'Invalid booking itemType' });
        }

        if (itemType === 'Flight') {
            if (!flight || !isValidObjectId(flight)) {
                return res.status(400).json({ message: 'Valid flight ID is required' });
            }

            if (extras?.seat) {
                const existingSeatBooking = await Booking.findOne({
                    itemType: 'Flight',
                    flight,
                    status: { $ne: 'Cancelled' },
                    'extras.seat': extras.seat,
                });
                if (existingSeatBooking) {
                    return res.status(400).json({ message: `Seat ${extras.seat} is already booked` });
                }
            }

            const updatedFlight = await Flight.findOneAndUpdate(
                { _id: flight, availableSeats: { $gt: 0 } },
                { $inc: { availableSeats: -1 } },
                { new: true }
            );

            if (!updatedFlight) {
                return res.status(400).json({ message: 'Flight not found or no seats available' });
            }
        }

        if (itemType === 'Hotel') {
            if (!hotel || !isValidObjectId(hotel)) {
                return res.status(400).json({ message: 'Valid hotel ID is required' });
            }
            const hotelExists = await Hotel.exists({ _id: hotel });
            if (!hotelExists) {
                return res.status(404).json({ message: 'Hotel not found' });
            }
        }

        const booking = await Booking.create({
            user: req.user._id,
            itemType,
            flight: itemType === 'Flight' ? flight : undefined,
            hotel: itemType === 'Hotel' ? hotel : undefined,
            totalPrice,
            extras,
        });

        const populated = await Booking.findById(booking._id)
            .populate('flight')
            .populate('hotel');

        res.status(201).json(populated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('flight')
            .populate('hotel')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel own booking (or admin)
// @route   PUT /api/bookings/:id/cancel
// @access  Private
export const cancelBooking = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Booking not found' });
    }

    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (booking.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }

        if (booking.status === 'Cancelled') {
            return res.status(400).json({ message: 'Booking is already cancelled' });
        }

        booking.status = 'Cancelled';
        const updatedBooking = await booking.save();

        if (booking.itemType === 'Flight' && booking.flight) {
            await Flight.findByIdAndUpdate(booking.flight, { $inc: { availableSeats: 1 } });
        }

        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'id name email')
            .populate('flight')
            .populate('hotel')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
export const updateBookingStatus = async (req, res) => {
    if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Booking not found' });
    }

    const { status } = req.body;
    if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid booking status' });
    }

    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        const previousStatus = booking.status;
        booking.status = status;
        const updatedBooking = await booking.save();

        // Keep flight seat counts consistent when cancelling or restoring a booking
        if (booking.itemType === 'Flight' && booking.flight && previousStatus !== status) {
            if (status === 'Cancelled') {
                await Flight.findByIdAndUpdate(booking.flight, { $inc: { availableSeats: 1 } });
            } else if (previousStatus === 'Cancelled') {
                await Flight.findByIdAndUpdate(booking.flight, { $inc: { availableSeats: -1 } });
            }
        }

        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
