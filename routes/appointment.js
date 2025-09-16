import express from "express";
import jwt from "jsonwebtoken";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// Middleware
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ error: "No token provided" });
  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// BOOK APPOINTMENT
router.post("/", authMiddleware, async (req, res) => {
  const appt = await Appointment.create({
    ...req.body,
    ownerId: req.user.id
  });
  res.json(appt);
});

// GET OWNER'S APPOINTMENTS
router.get("/", authMiddleware, async (req, res) => {
  const appts = await Appointment.find({ ownerId: req.user.id }).populate("petId");
  res.json(appts);
});

export default router;
