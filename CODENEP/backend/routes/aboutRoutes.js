import express from "express";
import multer from "multer";
import { getAboutData, updateAboutData } from "../controllers/aboutController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getAboutData);
router.put("/", upload.single("image"), updateAboutData);

export default router;
