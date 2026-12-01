import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './database/db.js';
import User from './models/User.js';
import Flight from './models/Flight.js';
import Hotel from './models/Hotel.js';
import Booking from './models/Booking.js';
import { users, flights, hotels } from './data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const importData = async () => {
    try {
        await connectDB();

        await Booking.deleteMany();
        await Flight.deleteMany();
        await Hotel.deleteMany();
        await User.deleteMany();

        // Use User.create so the pre-save password hashing hook runs
        await User.create(users);
        await Flight.insertMany(flights);
        await Hotel.insertMany(hotels);

        console.log('Data Imported!');
        process.exit(0);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();

        await Booking.deleteMany();
        await Flight.deleteMany();
        await Hotel.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit(0);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
