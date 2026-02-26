import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "footer.json";

export const getFooterData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateFooterData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.body.quickLinks) updated.quickLinks = JSON.parse(req.body.quickLinks);
    if (req.body.services) updated.services = JSON.parse(req.body.services);
    if (req.body.socials) updated.socials = JSON.parse(req.body.socials);
    if (req.body.contactInfo) updated.contactInfo = JSON.parse(req.body.contactInfo);
    writeData(FILE, updated);
    res.json({ message: "Footer updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
