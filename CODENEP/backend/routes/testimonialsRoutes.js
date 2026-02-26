import express from "express";
import { getTestimonialsData, updateTestimonialsData } from "../controllers/testimonialsController.js";

const router = express.Router();

router.get("/", getTestimonialsData);
router.put("/", updateTestimonialsData);

export default router;
