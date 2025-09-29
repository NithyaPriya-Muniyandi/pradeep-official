import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import heroBg from '../assets/hero.jpg';

export default function Home() {
  // Looping content messages
  const messages = [
    "Working for the people",
    "With integrity and honesty",
    "For a better future",
    "Progress for all",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000); // change every 3 seconds
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <section
      id="home"
      className="relative bg-bjpOrange text-white py-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Pradeep for Progress
        </h1>

        {/* Looping text with motion effect */}
        <motion.p
          key={index} // 🔹 re-triggers animation on change
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-lg md:text-xl mb-6"
        >
          {messages[index]}
        </motion.p>

        <a
          href="#updates"
          className="inline-block bg-white text-bjpOrange px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Latest Updates
        </a>
      </div>
    </section>
  );
}
