import dns from 'dns';
import mongoose from 'mongoose';

let connectionPromise = null;

const connectWithRetry = async (mongoUri) => {
    const options = { serverSelectionTimeoutMS: 8000 };

    try {
        return await mongoose.connect(mongoUri, options);
    } catch (error) {
        // Some local/ISP DNS resolvers refuse SRV lookups needed by mongodb+srv:// URIs
        if (mongoUri.startsWith('mongodb+srv://') && error.message.includes('querySrv')) {
            dns.setServers(['8.8.8.8', '1.1.1.1']);
            return await mongoose.connect(mongoUri, options);
        }
        throw error;
    }
};

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (connectionPromise) {
        return connectionPromise;
    }

    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travelbooking';

    connectionPromise = connectWithRetry(mongoUri)
        .then((conn) => {
            console.log(`MongoDB Connected: ${conn.connection.host}`);
            return conn;
        })
        .catch((error) => {
            connectionPromise = null;
            console.error(`MongoDB Connection Error: ${error.message}`);
            throw error;
        });

    return connectionPromise;
};

export default connectDB;
