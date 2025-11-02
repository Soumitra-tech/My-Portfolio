import { motion } from "framer-motion";

const skills = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind",
  "Git",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 px-6 md:px-12 mt-16 rounded-2xl bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(79,70,229,0.1),_transparent_60%)]"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500"
      >
        My Skills
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {skills.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.1, rotate: 2 }}
            className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:from-cyan-500 hover:to-indigo-500 transition-all duration-300"
          >
            {s}
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 mt-10 italic"
      >
        Constantly learning and improving with every project 🚀
      </motion.p>
    </section>
  );
}

