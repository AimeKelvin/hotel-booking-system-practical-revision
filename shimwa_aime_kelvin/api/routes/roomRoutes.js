import express from "express";
import {
  createRoom, 
  getRooms
} from "../controllers/roomController.js";

const router = express.Router();

router.post("/add", createRoom);
router.get("/", getRooms);

export default router;
