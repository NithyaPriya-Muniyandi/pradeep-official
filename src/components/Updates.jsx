import { motion } from "framer-motion";

const blogPosts = [
  {
    id: 1,
    title: "BJP works in Madurai – 2025 summary",
    summary:
      "A look back at the achievements of BJP under Pradeep’s leadership …",
    date: "2025-08-20",
  },
  {
    id: 2,
    title: "Upcoming public meeting – Schedule",
    summary: "Join us on 30th September for a public rally in …",
    date: "2025-09-10",
  },
];

export default function Updates() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section id="updates" className="py-16 bg-white text-bjpDark">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Latest Updates
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
              custom={index}
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
            >
              <div className="text-sm text-gray-500 mb-2">{post.date}</div>
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="text-gray-700">{post.summary}</p>
              <a
                href={`/blog/${post.id}`}
                className="mt-4 inline-block text-bjpOrange hover:underline"
              >
                Read more →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
