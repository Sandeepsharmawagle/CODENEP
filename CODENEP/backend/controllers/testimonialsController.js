import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "testimonials.json";

export const getTestimonialsData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTestimonialsData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.body.testimonials) {
      updated.testimonials = JSON.parse(req.body.testimonials);
    }
    writeData(FILE, updated);
    res.json({ message: "Testimonials updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
