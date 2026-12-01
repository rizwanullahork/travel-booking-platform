import express from 'express';
import {
    getBookedSeats,
    createBooking,
    getMyBookings,
    cancelBooking,
    getAllBookings,
    updateBookingStatus,
} from '../controllers/bookingController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/flight/:flightId/seats', getBookedSeats);
router.get('/my', protect, getMyBookings);
router.put('/:id/cancel', protect, cancelBooking);
router.put('/:id/status', protect, admin, updateBookingStatus);
router.route('/').get(protect, admin, getAllBookings).post(protect, createBooking);

export default router;
