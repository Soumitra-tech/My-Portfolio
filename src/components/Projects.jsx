import { motion } from "framer-motion";
import { Github } from "lucide-react"; // nice icon for GitHub button

const projects = [
  {
    title: "Food Ordering System 🍔",
    desc: "A complete MERN stack food ordering platform with authentication, menu browsing, cart and order management. Designed for scalability and performance.",
    github: "https://github.com/Soumitra-tech/Food-Ordering-System",
  },
  {
    title: "GitHub Jobs Pro 💼",
    desc: "A modern job search and listing web app built with React, integrating public jobs API with filters, search, and responsive UI.",
    github: "https://github.com/Soumitra-tech/Github-Jobs-Pro",
  },
  {
    title: "AI Virtual Interviewer 🤖",
    desc: "An AI-powered mock interview platform simulating real job interviews with dynamic question generation and performance feedback.",
    github: "https://github.com/Soumitra-tech/Ai-Virtual-Interviewer",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 px-6 md:px-12 mt-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* Glow background */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_bottom_right,_#3b82f6,_transparent_60%)]"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/70 backdrop-blur border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-2">{p.title}</h3>
            <p className="text-gray-300 leading-relaxed">{p.desc}</p>

            <div className="mt-4">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-indigo-400 hover:text-cyan-400 transition-colors duration-200"
              >
                <Github className="w-5 h-5" /> View Code
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        viewport={{ once: true }}
        className="text-center text-gray-400 mt-12 italic"
      >
        More exciting projects coming soon... 🚀
      </motion.p>
    </section>
  );
}

