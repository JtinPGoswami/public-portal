
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB Connected: ${mongoose.connection.host}`);
    } catch (error) {
        console.error('MongoDB connection failed. Check MONGODB_URI, credentials and network access.', error.code ?? error.name);
        process.exit(1);
    }
};

export default connectDB;
