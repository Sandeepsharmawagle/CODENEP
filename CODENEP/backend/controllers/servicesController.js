import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "services.json";

export const getServicesData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateServicesData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.body.services) {
      updated.services = JSON.parse(req.body.services);
    }
    writeData(FILE, updated);
    res.json({ message: "Services updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
