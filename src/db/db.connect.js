import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({
    path: "../../.env",
})

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb+srv://rushikeshmanjre221004:groot221004@cluster0.bf3nb.mongodb.net/find_donor");
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}

export default connectDb;