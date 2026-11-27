import express from "express";
import { createEvent, deleteEvent, getEvent, getEvents, updateEvent } from "../controllers/eventController.js";
import { organizerOnly, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getEvent);
router.post("/", protect, organizerOnly, createEvent);
router.put("/:id", protect, organizerOnly, updateEvent);
router.delete("/:id", protect, organizerOnly, deleteEvent);

export default router;
