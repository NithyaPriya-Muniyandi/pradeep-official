import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-white shadow-md z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-bjpOrange text-2xl font-bold">Pradeep BJP</div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 font-medium">
          <a href="#home" className="hover:text-bjpSaffron">Home</a>
          <a href="#about" className="hover:text-bjpSaffron">About Pradeep</a>
          <a href="#work" className="hover:text-bjpSaffron">Party Work</a>
          <a href="#updates" className="hover:text-bjpSaffron">Latest Updates</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 border rounded text-bjpDark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Nav with Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-md border-t overflow-hidden"
          >
            <nav className="flex flex-col space-y-2 p-4 font-medium">
              <a href="#home" className="hover:text-bjpSaffron" onClick={() => setIsOpen(false)}>Home</a>
              <a href="#about" className="hover:text-bjpSaffron" onClick={() => setIsOpen(false)}>About Pradeep</a>
              <a href="#work" className="hover:text-bjpSaffron" onClick={() => setIsOpen(false)}>Party Work</a>
              <a href="#updates" className="hover:text-bjpSaffron" onClick={() => setIsOpen(false)}>Latest Updates</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
