import express from "express";
import { createCorrection, getCorrections } from "../controllers/correctionController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createCorrection);
router.get("/:evaluationId", protect, getCorrections);

export default router;
