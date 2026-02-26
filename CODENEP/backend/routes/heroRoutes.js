import express from "express";
import multer from "multer";
import {
  uploadHeroImage,
  uploadLogo,
  getHero,
  getAbout
} from "../controllers/heroController.js";

const router = express.Router();

// Multer config
const upload = multer({ dest: "uploads/" });

router.post("/upload-image", upload.single("image"), uploadHeroImage);
router.post("/upload-logo", upload.single("logo"), uploadLogo);
router.get("/", getHero);
router.get("/about", getAbout);

export default router;