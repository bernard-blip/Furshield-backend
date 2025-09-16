import express from "express";
import jwt from "jsonwebtoken";
import Pet from "../models/Pet.js";

const router = express.Router();

// Middleware to protect routes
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

// CREATE PET
router.post("/", authMiddleware, async (req, res) => {
  const pet = await Pet.create({ ...req.body, ownerId: req.user.id });
  res.json(pet);
});

// GET OWNER'S PETS
router.get("/", authMiddleware, async (req, res) => {
  const pets = await Pet.find({ ownerId: req.user.id });
  res.json(pets);
});

export default router;
