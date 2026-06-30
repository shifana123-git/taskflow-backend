import express from "express";
import { createProject } from "../controllers/projectController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE PROJECT (protected)
router.post("/", protect, createProject);

export default router;