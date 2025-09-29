import { motion } from "framer-motion";
import pradeepImage from "../assets/pradeepimg1.jpeg"; // 🔹 Import your image from assets

export default function About() {
  // Variants for staggered text animation
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section id="about" className="py-16 bg-white text-bjpDark">
      <div className="max-w-5xl mx-auto px-6 md:flex md:items-center">
        {/* Image with motion */}
        <motion.div
          className="md:w-1/2 mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img
            src={pradeepImage}
            alt="Pradeep"
            className="rounded-lg shadow-lg"
          />
        </motion.div>

        {/* Text with staggered motion */}
        <motion.div
          className="md:w-1/2 md:pl-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl font-bold mb-4"
            custom={1}
            variants={textVariants}
          >
            About Pradeep
          </motion.h2>
          <motion.p
            className="text-lg mb-6"
            custom={2}
            variants={textVariants}
          >
            Pradeep is a dedicated public servant, committed to serving his
            constituency with honesty, transparency, and action. With years of
            experience in public service and a passion for grassroots
            development, he stands for growth, justice, and empowerment.
          </motion.p>

          {/* View Bio Button */}
          <motion.a
            href="#bio" // 🔹 you can change this link or trigger a modal
            className="inline-block px-6 py-3 bg-bjpOrange text-white font-semibold rounded-lg shadow-md hover:bg-orange-600 transition"
            custom={3}
            variants={textVariants}
          >
            View Bio
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
