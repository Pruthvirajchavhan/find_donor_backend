import app from "./app.js";
import connectDb from "./db/db.connect.js";
import authRoutes from "./routes/auth.routes.js";
import bloodDonateRoutes from "./routes/bloodDonation.routes.js";
import bloodRequestRoutes from "./routes/bloodRequest.routes.js";

const PORT = process.env.PORT || 5000;

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error starting server:", error);
    process.exit(1);
  });

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/blood-donations", bloodDonateRoutes);
app.use("/api/v1/blood-requests", bloodRequestRoutes);
