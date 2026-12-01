import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './database/db.js';
import authRoutes from './routes/authRoutes.js';
import flightRoutes from './routes/flightRoutes.js';
import hotelRoutes from './routes/hotelRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Travel Booking API is running...');
});

// Ensure MongoDB connection before handling API requests (important for serverless)
const ensureDB = async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
};

app.use('/api/auth', ensureDB, authRoutes);
app.use('/api/flights', ensureDB, flightRoutes);
app.use('/api/hotels', ensureDB, hotelRoutes);
app.use('/api/bookings', ensureDB, bookingRoutes);

app.use((req, res) => {
    res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
    res.status(statusCode).json({
        message: err.message || 'Internal Server Error',
    });
});

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        connectDB().catch(() => {
            console.error('Check MONGO_URI in backend/.env and MongoDB Atlas IP whitelist.');
        });
    });
}

export default app;
