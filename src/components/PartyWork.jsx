import { motion } from "framer-motion";
import infraImg from "../assets/infra.jpg";
import healthImg from "../assets/health.jpg";
import educationImg from "../assets/education.jpg";
import womenImg from "../assets/women.jpg";

const workItems = [
  {
    title: "Infrastructure Development",
    description: "Roads, drainage, street lighting, sanitation in local areas.",
    image: infraImg,
  },
  {
    title: "Public Health & Welfare",
    description: "Health camps, schemes, assistance during emergencies.",
    image: healthImg,
  },
  {
    title: "Education & Youth",
    description: "Scholarships, skill training, youth engagement programs.",
    image: educationImg,
  },
  {
    title: "Women & Community",
    description: "Women empowerment, social welfare initiatives, community events.",
    image: womenImg,
  },
];

export default function PartyWork() {
  // Motion variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section id="work" className="py-16 bg-gray-50 text-bjpDark">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Party Work & Achievements
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {workItems.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white p-4 rounded-lg shadow-md overflow-hidden"
              custom={index}
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
              viewport={{ once: true, amount: 0.3 }} // triggers when 30% of card is visible
              whileHover={{ scale: 1.05, boxShadow: "0px 15px 25px rgba(0,0,0,0.2)" }}
            >
              <motion.img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
                initial={{ scale: 0.95 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
              />
              <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
