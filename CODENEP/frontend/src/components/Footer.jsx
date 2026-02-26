import { useEffect, useState } from "react";
import { fetchFooter } from "../services/api";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";

const socialIconMap = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  twitter: FaTwitter,
  youtube: FaYoutube,
};

const Footer = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchFooter()
      .then(setData)
      .catch((err) => console.log(err));
  }, []);

  const handleLinkClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="pt-16 pb-8 text-gray-300 bg-gray-900">
      <div className="px-6 mx-auto max-w-7xl md:px-12">
        <div className="grid gap-10 pb-12 border-b border-gray-800 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-white">
              {data?.brandName}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              {data?.description}
            </p>
            <div className="flex gap-3">
              {data?.socials?.map((s, i) => {
                const Icon = socialIconMap[s.platform];
                return Icon ? (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-9 h-9 text-gray-400 transition-all border border-gray-700 rounded-full hover:bg-amber-500 hover:text-white hover:border-amber-500"
                  >
                    <Icon size={14} />
                  </a>
                ) : null;
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {data?.quickLinks?.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm text-gray-400 transition-colors cursor-pointer hover:text-amber-500"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Projects
            </h4>
            <ul className="space-y-3">
              {data?.projectLinks?.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-amber-500"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-amber-500 flex-shrink-0" />
                <p className="text-sm text-gray-400">
                  {data?.contactInfo?.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-amber-500 flex-shrink-0" />
                <a
                  href={`tel:${data?.contactInfo?.phone}`}
                  className="text-sm text-gray-400 hover:text-amber-500"
                >
                  {data?.contactInfo?.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-amber-500 flex-shrink-0" />
                <a
                  href={`mailto:${data?.contactInfo?.email}`}
                  className="text-sm text-gray-400 hover:text-amber-500"
                >
                  {data?.contactInfo?.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-sm text-center text-gray-500">
          {data?.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
