import express from "express";
import { getContactData, updateContactData, submitEnquiry } from "../controllers/contactController.js";

const router = express.Router();

router.get("/", getContactData);
router.put("/", updateContactData);
router.post("/enquiry", submitEnquiry);

export default router;
