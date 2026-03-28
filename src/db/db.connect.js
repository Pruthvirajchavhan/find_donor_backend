import mongoose from "mongoose";

const connectDb = async () => {
    try {
        // Dhyaan dena: Agar .env mein MONGODB_URI likha hai, toh yahan bhi wahi likho
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}`); 
        console.log(`\n MongoDB connected!`);
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
        process.exit(1);
    }
};

export default connectDb;