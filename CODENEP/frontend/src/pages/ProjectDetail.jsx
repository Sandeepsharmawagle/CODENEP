import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProjectById, submitEnquiry } from "../services/api";
import {
  MapPin, Waves, Dumbbell, Baby, Flower2, Home, ArrowUpFromLine,
  Car, ShieldCheck, Zap, Flame, Lock, PersonStanding, Building2,
  Droplets, Cctv, TreePine, CircleDot, Users, ShoppingCart,
  Droplet, ShieldAlert, Trees, CookingPot, Gem, Smartphone, TrainFront,
  CircleParking, Phone, Leaf, Drama, Bike, BookOpen, Wifi,
  User, Mail, MessageSquare, Send
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const amenityIcons = {
  "Swimming Pool": Waves,
  "Badminton Court": CircleDot,
  "Play Area": Baby,
  "Yoga Deck": Flower2,
  "Gymnasium": Dumbbell,
  "Club House": Home,
  "Lift": ArrowUpFromLine,
  "Parking": Car,
  "Security": ShieldCheck,
  "Power Backup": Zap,
  "Fire Sprinklers": Flame,
  "24x7 Security": Lock,
  "Gym": Dumbbell,
  "Jogging Track": PersonStanding,
  "Community Hall": Building2,
  "Rain Water Harvesting": Droplets,
  "CCTV Surveillance": Cctv,
  "Landscaped Gardens": TreePine,
  "Tennis Court": CircleDot,
  "Multipurpose Hall": Building2,
  "Senior Citizen Area": Users,
  "Shopping Complex": ShoppingCart,
  "24/7 Water Supply": Droplet,
  "Fire Safety": ShieldAlert,
  "Private Garden": Trees,
  "Modular Kitchen": CookingPot,
  "Italian Marble": Gem,
  "Home Automation": Smartphone,
  "Metro Connectivity": TrainFront,
  "Covered Parking": CircleParking,
  "Intercom": Phone,
  "Green Landscape": Leaf,
  "Yoga Area": Flower2,
  "Amphitheatre": Drama,
  "Cycling Track": Bike,
  "Library": BookOpen,
  "Wi-Fi Campus": Wifi,
};

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchProjectById(id)
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await submitEnquiry({ ...form, project: project?.title });
      setFormStatus("success");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      setFormStatus("error");
    } finally {
      setSending(false);
      setTimeout(() => setFormStatus(null), 4000);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-10 h-10 border-4 rounded-full border-amber-500 border-t-transparent animate-spin"></div>
        </div>
      </>
    );
  }

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-screen">
          <h2 className="text-2xl font-bold text-gray-900">Project Not Found</h2>
          <a href="/" className="mt-4 text-amber-500 hover:underline">Go back home</a>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* Hero Banner */}
      <section
        className="relative flex items-end min-h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${project.bannerImage || project.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="relative z-10 w-full px-6 pb-10 mx-auto max-w-7xl md:px-12">
          <div className="inline-block px-6 py-4 bg-gray-900/80 backdrop-blur-sm rounded-lg">
            <h1 className="text-2xl font-bold text-white md:text-3xl">
              {project.title}
            </h1>
            <p className="flex items-center gap-1 mt-1 text-sm text-gray-300">
              <MapPin size={14} />
              {project.location}
            </p>
          </div>
        </div>
      </section>

      {/* About Section - image + text side by side */}
      <section className="py-16 bg-white">
        <div className="px-6 mx-auto max-w-7xl md:px-12">
          <h2 className="inline-block pb-3 mb-10 text-3xl font-bold text-gray-900 border-b-2 border-gray-900">
            About
          </h2>
          <div className="grid items-start gap-12 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg">
              <img
                src={project.aboutImage || project.image}
                alt={project.title}
                className="object-cover w-full h-[350px]"
              />
            </div>
            <div>
              <p className="leading-relaxed text-gray-600">{project.about}</p>
              {project.aboutDetails && (
                <div className="mt-6 space-y-1">
                  {project.aboutDetails.split("\n").map((line, i) => (
                    <p key={i} className="text-sm text-gray-700">{line}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="px-6 mx-auto max-w-7xl md:px-12">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Amenities</h2>
              <p className="mt-2 text-sm text-gray-500">
                Discover the features that make {project.title} exceptional
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {project.amenities.map((item, i) => {
                const IconComponent = amenityIcons[item] || ShieldCheck;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-100 rounded-full shadow-sm hover:shadow-md hover:border-amber-200 transition-all"
                  >
                    <IconComponent size={18} className="text-amber-500 flex-shrink-0" />
                    <span className="text-xs font-medium text-gray-700 truncate">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Floor Plans */}
      {project.floorPlans && project.floorPlans.length > 0 && (
        <section className="py-16 bg-white">
          <div className="px-6 mx-auto max-w-7xl md:px-12">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Floor Plan</h2>
              <p className="mt-2 text-sm text-gray-500">
                {project.title} in {project.location}
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {project.floorPlans.map((plan, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-xl group"
                >
                  <img
                    src={plan.image}
                    alt={plan.title}
                    className="object-cover w-full h-[350px]"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-amber-600/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-6 text-white">
                      <h3 className="text-lg font-bold">{plan.title}</h3>
                      <p className="mt-1 text-sm text-white/90">{plan.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="px-6 mx-auto max-w-7xl md:px-12">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Gallery</h2>
              <p className="mt-2 text-sm text-gray-500">
                {project.title} in {project.location}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((img, i) => (
                <div key={i} className="overflow-hidden rounded-xl">
                  <img
                    src={img}
                    alt={`${project.title} gallery ${i + 1}`}
                    className="object-cover w-full h-56 transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry Form */}
      <section className="py-16 bg-gray-100">
        <div className="px-6 mx-auto max-w-7xl md:px-12">
          <div className="grid overflow-hidden bg-white md:grid-cols-2 rounded-2xl shadow-sm">
            <div className="px-8 py-10 md:px-12 md:py-14">
              <h2 className="mb-1 text-xl font-bold text-gray-900">Enquiry</h2>
              <p className="mb-8 text-xs text-gray-400">Get in touch with us for more details</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 text-sm text-gray-700 placeholder-amber-300 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-amber-400 transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Your Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 text-sm text-gray-700 placeholder-amber-300 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-amber-400 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 text-sm text-gray-700 placeholder-amber-300 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-amber-400 transition-colors"
                />
                <div className="px-4 py-3 text-sm font-medium text-gray-800 bg-amber-50 border border-amber-200 rounded-md">
                  {project.title}
                </div>
                <textarea
                  placeholder="Your Message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 text-sm text-gray-700 placeholder-amber-300 bg-white border border-gray-200 rounded-md resize-none focus:outline-none focus:border-amber-400 transition-colors"
                />

                {formStatus === "success" && (
                  <p className="text-sm font-medium text-green-600">Enquiry submitted successfully!</p>
                )}
                {formStatus === "error" && (
                  <p className="text-sm font-medium text-red-500">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="px-7 py-2.5 text-sm font-bold text-white bg-gray-900 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {sending ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
            <div className="hidden md:block">
              <img
                src={project.enquiryImage || project.image}
                alt={project.title}
                className="object-cover w-full h-full rounded-r-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProjectDetail;
