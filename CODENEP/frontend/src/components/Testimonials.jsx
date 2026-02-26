import { useEffect, useState } from "react";
import { fetchTestimonials } from "../services/api";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const Testimonials = () => {
  const [data, setData] = useState(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetchTestimonials()
      .then(setData)
      .catch((err) => console.log(err));
  }, []);

  const items = data?.testimonials || [];
  const total = items.length;

  const next = () => setCurrent((prev) => (prev + 1) % total);
  const prev = () => setCurrent((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (total === 0) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [total]);

  const item = items[current];

  return (
    <section id="testimonials" className="py-20 bg-white md:py-28">
      <div className="px-6 mx-auto max-w-7xl md:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest uppercase text-amber-500">
            {data?.sectionSubtitle}
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            {data?.sectionTitle}
          </h2>
        </div>

        {item && (
          <div className="relative max-w-3xl mx-auto text-center">
            {/* Quote Icon */}
            <Quote
              size={48}
              className="mx-auto mb-6 text-amber-500/20"
              fill="currentColor"
            />

            {/* Testimonial Text */}
            <p className="mb-8 text-lg italic leading-relaxed text-gray-600 md:text-xl">
              &ldquo;{item.text}&rdquo;
            </p>

            {/* Avatar & Info */}
            <div className="flex flex-col items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="object-cover w-16 h-16 border-4 rounded-full border-amber-100"
              />
              <div>
                <h4 className="text-lg font-bold text-gray-900">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < item.rating
                        ? "text-amber-400 fill-amber-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            {total > 1 && (
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={prev}
                  className="flex items-center justify-center w-10 h-10 transition-colors border border-gray-200 rounded-full cursor-pointer hover:bg-amber-500 hover:text-white hover:border-amber-500"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  className="flex items-center justify-center w-10 h-10 transition-colors border border-gray-200 rounded-full cursor-pointer hover:bg-amber-500 hover:text-white hover:border-amber-500"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}

            {/* Dots */}
            {total > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                      i === current ? "bg-amber-500" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
