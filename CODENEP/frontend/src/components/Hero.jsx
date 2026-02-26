import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchHero } from "../services/api";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  const [data, setData] = useState(null);
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHero()
      .then((res) => {
        setData(res);
        setTimeout(() => setAnimate(true), 300);
      })
      .catch((err) => console.log(err));
  }, []);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen bg-center bg-cover"
      style={{
        backgroundImage: `url(${data?.backgroundImage})`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

      <div className="relative z-10 px-6 text-center text-white max-w-4xl">
        <h1
          className={`text-4xl md:text-6xl lg:text-7xl font-bold leading-tight transition-all duration-1000 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {data?.title}
        </h1>

        <p
          className={`mt-4 text-lg md:text-2xl font-light tracking-wide text-gray-200 transition-all duration-1000 delay-300 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {data?.subtitle}
        </p>

        <p
          className={`mt-4 text-sm md:text-base max-w-2xl mx-auto text-gray-300 transition-all duration-1000 delay-500 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {data?.description}
        </p>

        <div
          className={`mt-8 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-700 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
       
          <button
            onClick={() => scrollToSection(data?.ctaLink || "#projects")}
            className=" w-35 mt-10 px-30 py-30 w-40px h-15px text-10px font-semibold text-nb rounded-full bg-amber-500 hover:bg-amber-600 transition-all shadow-lg hover:shadow-amber-500/30 cursor-pointer"
          >
            
            {data?.ctaText || "Explore Projects"}
          </button>
          
          <button
            onClick={() => {
              navigate("/projects");
              setTimeout(() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }, 400);
            }}
            className="w-25 mt-10 px px-8 py-3.5 text-sm font-semibold text-white border-2 border-white/40 rounded-full hover:bg-white/10 transition-all cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection("#about")}
        className="absolute z-10 text-white cursor-pointer bottom-8 animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;