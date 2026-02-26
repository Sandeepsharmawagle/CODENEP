import nodemailer from "nodemailer";
import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "contact.json";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const getContactData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateContactData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.body.socials) {
      updated.socials = JSON.parse(req.body.socials);
    }
    writeData(FILE, updated);
    res.json({ message: "Contact updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const submitEnquiry = async (req, res) => {

  // 👇 ADD THESE TWO LINES HERE
  console.log("🔥 HIT ENQUIRY ROUTE");
  console.log("BODY:", req.body);

  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email and message are required" });
    }

    const adminEmail = process.env.ADMIN_EMAIL || "sandipsharm4321@gmail.com";

    const mailOptions = {
      from: `"GuruJi Homes Website" <${process.env.SMTP_USER}>`,
      to: adminEmail,
      subject: `New Enquiry from ${name}`,
      html: `...`
    };

    try {
      await transporter.sendMail(mailOptions);
    } catch (emailErr) {
      console.error("Email sending failed:", emailErr.message);
    }

    res.json({ message: "Enquiry submitted successfully", data: req.body });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
