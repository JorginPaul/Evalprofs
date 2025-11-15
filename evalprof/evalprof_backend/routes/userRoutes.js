import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "All users" });
});

export default router;