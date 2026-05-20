import express from "express";
import {
  addGuest,
  getGuests
} from "../controllers/guestController.js";

const router = express.Router();

router.post("/register", addGuest);
router.get("/", getGuests);

export default router;
