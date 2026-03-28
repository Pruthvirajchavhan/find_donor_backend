import dotenv from "dotenv";
dotenv.config({ path: './.env' }); // Sabse pehle config load karo
import app from "./app.js";
import connectDb from "./db/db.connect.js";
import authRoutes from "./routes/auth.routes.js";
import bloodDonateRoutes from "./routes/bloodDonation.routes.js";
import bloodRequestRoutes from "./routes/bloodRequest.routes.js";


const PORT = process.env.PORT || 5000;

await connectDb();

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/blood-donations", bloodDonateRoutes);
app.use("/api/v1/blood-requests", bloodRequestRoutes);

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
})