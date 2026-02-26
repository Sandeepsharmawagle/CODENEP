import cloudinary from "../config/cloudinary.js";

let heroData = {
  logo: "https://res.cloudinary.com/dunualrkz/image/upload/v1772020616/logo-05_ll7lvr.png",
  image: "https://res.cloudinary.com/dunualrkz/image/upload/v1772022710/download_sqcxe2.jpg",
  title: "GURUJI HOMES",
  subtitle: "Invest in Your Future. Live Your Dream."
};

let aboutData = {
  image: "https://res.cloudinary.com/dunualrkz/image/upload/v1772022710/download_sqcxe2.jpg",
  title: "Unlocking Doors to Your Dream Home",
  description:
    "At Guruji Homes, we take a client-centered approach, focused on transparency and customer satisfaction.",
  experience: "14",
  customers: "500+",
  sales: "1000+"
};

export const getAbout = (req, res) => {
  res.json(aboutData);
};
// 🔹 Upload Hero Image
export const uploadHeroImage = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);

    heroData.image = result.secure_url;

    res.json({
      message: "Hero image uploaded successfully",
      imageUrl: result.secure_url
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Upload Logo
export const uploadLogo = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);

    heroData.logo = result.secure_url;

    res.json({
      message: "Logo uploaded successfully",
      logoUrl: result.secure_url
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Get Hero Data
export const getHero = (req, res) => {
  res.json(heroData);
};