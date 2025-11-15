import express from "express";
import { createCourse, getCourses, getCourse, updateCourse, deleteCourse } from "../controllers/courseController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
.get(protect, getCourses)
.post(protect, createCourse);

router.route("/:id")
.get(protect, getCourse)
.put(protect, updateCourse)
.delete(protect, deleteCourse);

export default router;
