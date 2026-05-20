import express from "express";
import {
  getBookings,
  addBooking,
  deleteBooking
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/", getBookings);
router.post("/", addBooking);
router.delete("/:id", deleteBooking);

export default router;