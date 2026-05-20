import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session";
import authRoutes from "./routes/authRoutes.js";
import roomRoutes from "./routes/roomRoutes.js"
import guestRoutes from "./routes/guestRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"
import reportRoutes from "./routes/reportRoutes.js"
import bookingRoutes from "./routes/bookingRoutes.js"

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false
  }
}));

app.use("/auth", authRoutes);
app.use("/rooms", roomRoutes);
app.use("/guests", guestRoutes)
app.use("/booking", bookingRoutes)
app.use("/payments", paymentRoutes);
app.use("/reports", reportRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Parachute backend running" });
});



app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
