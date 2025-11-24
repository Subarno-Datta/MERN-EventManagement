import mongoose from "mongoose";

export const connectDb = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log('Successfully connected to database');
    } catch (error) {
        console.log(`Couldn't connect to database, error is ${error.message}`);
        process.exit(1);
    }
};