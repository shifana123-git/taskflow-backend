import express from "express";
import {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  deleteTask,
} from "../controllers/taskController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ TEST ROUTE (MUST BE FIRST)
router.get("/test", (req, res) => {
  res.send("TASK ROUTES WORKING 🚀");
});

// CREATE TASK
router.post("/", protect, createTask);

// UPDATE TASK STATUS
router.put("/:id/status", protect, updateTaskStatus);

// DELETE TASK
router.delete("/:id", protect, deleteTask);

// GET TASKS BY PROJECT (KEEP LAST among GET routes)
router.get("/:projectId", protect, getTasksByProject);

export default router;