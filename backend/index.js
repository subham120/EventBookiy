import cors from "cors";
import "dotenv/config";
import express from "express";
import connectDB from "./database/db.js";
import authRoutes from "./routes/auth.js";
import bookingRoutes from "./routes/bookings.js";
import eventRoutes from "./routes/events.js";

connectDB();

const app = express();
app.use(cors(), express.json());

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

app.listen(process.env.PORT || 5000, () => console.log("Server is running"));
