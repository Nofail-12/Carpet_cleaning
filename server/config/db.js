import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const Mongo_URI = "mongodb://localhost:27017/carpetcare";
    await mongoose.connect(Mongo_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;
