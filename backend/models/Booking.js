import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
        itemType: { type: String, required: true, enum: ['Flight', 'Hotel'] },
        flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight' },
        hotel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' },
        totalPrice: { type: Number, required: true, min: 0 },
        status: {
            type: String,
            required: true,
            enum: ['Confirmed', 'Pending', 'Cancelled'],
            default: 'Confirmed',
        },
        bookingDate: { type: Date, required: true, default: Date.now },
        extras: { type: Object }, // E.g., seat number, check-in date
    },
    { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
