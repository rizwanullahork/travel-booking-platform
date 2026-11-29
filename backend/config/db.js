import dns from 'dns';
import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travelbooking';

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Some local/ISP DNS resolvers refuse SRV lookups needed by mongodb+srv:// URIs
    if (mongoUri.startsWith('mongodb+srv://') && error.message.includes('querySrv')) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        const conn = await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return;
      } catch (retryError) {
        console.error(`Error: ${retryError.message}`);
        process.exit(1);
      }
    }
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
