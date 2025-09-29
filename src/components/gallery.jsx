import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import pradeepimg1 from "../assets/pradeepimg1.jpeg";
import pradeepimg2 from "../assets/pradeepimg2.jpeg";
import pradeepimg3 from "../assets/pradeepimg3.jpeg";
import pradeepimg4 from "../assets/pradeepimg4.jpeg";
import pradeepimg5 from "../assets/pradeepimg5.jpeg";
import pradeepimg6 from "../assets/pradeepimg6.jpeg";
import pradeepimg7 from "../assets/pradeepimg7.jpeg";
import pradeepimg8 from "../assets/pradeepimg8.jpeg";
import pradeepimg9 from "../assets/pradeepimg9.jpeg";
import pradeepimg10 from "../assets/pradeepimg10.jpeg";

export default function Gallery() {
  const images = [
    pradeepimg1,
    pradeepimg2,
    pradeepimg3,
    pradeepimg4,
    pradeepimg5,
    pradeepimg6,
    pradeepimg7,
    pradeepimg8,
    pradeepimg9,
    pradeepimg10,
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // 🔹 Auto-play effect (every 4s)
  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="gallery" className="py-16 bg-orange-100">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8 text-bjpDark">Gallery</h2>

        {/* Carousel Container */}
        <div className="relative overflow-hidden rounded-lg">
          <div className="relative h-64 md:h-96 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={images[index]}
                alt={`Gallery ${index + 1}`}
                className="absolute w-full h-full object-contain rounded-lg"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
            </AnimatePresence>
          </div>

          {/* Prev & Next Buttons */}
<button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white text-[#FF9933] p-2 rounded-full shadow hover:bg-gray-100 transition"
          >
            <FiChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white text-[#FF9933] p-2 rounded-full shadow hover:bg-gray-100 transition"
          >
            <FiChevronRight size={24} />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-4 space-x-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? "bg-[#FF9933]" : "bg-gray-300"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
