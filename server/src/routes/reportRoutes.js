import express from "express";
import {
  createReport,
  getAllReports,
  markReviewed,
} from "../controllers/reportController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createReport);
router.get("/", protect, adminOnly, getAllReports);
router.patch("/:id/review", protect, adminOnly, markReviewed);

export default router;
