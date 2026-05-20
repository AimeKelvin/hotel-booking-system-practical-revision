import express from "express";
import {
  dailyPaymentsReport,
  availableRoomsReport,
  occupiedRoomsReport,
  bookingsReport,
  dailyCheckInsReport,
  dailyCheckOutsReport
} from "../controllers/reportController.js";

const router = express.Router();

router.get("/daily-payments", dailyPaymentsReport);
router.get("/available-rooms", availableRoomsReport);
router.get("/occupied-rooms", occupiedRoomsReport);
router.get("/bookings", bookingsReport);
router.get("/daily-checkins", dailyCheckInsReport);
router.get("/daily-checkouts", dailyCheckOutsReport);

export default router;