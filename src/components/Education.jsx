import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "B.Tech in Computer Science",
      institution: "Arka Jain University, Jamshedpur",
      duration: "2022 – 2026",
      details:
        "Focused on software development, data structures, algorithms, and full-stack web technologies. Engaged in multiple tech projects and hackathons.",
    },
  ];

  return (
    <section
      id="education"
      className="relative py-20 px-6 md:px-12 mt-16 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden"
    >
      {/* Gradient glow background */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_bottom_left,_#06b6d4,_transparent_60%)]"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500"
      >
        Education
      </motion.h2>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical timeline line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-indigo-500 opacity-50"></div>

        {education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className={`relative mb-10 md:w-1/2 ${
              i % 2 === 0
                ? "md:ml-auto md:pl-10"
                : "md:mr-auto md:pr-10 text-right"
            }`}
          >
            {/* Timeline dot */}
            <div className="absolute left-1 md:left-1/2 transform md:-translate-x-1/2 bg-cyan-400 w-4 h-4 rounded-full border-4 border-gray-900 shadow-md"></div>

            <div className="bg-gray-800/80 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <h3 className="font-semibold text-lg">{edu.degree}</h3>
              </div>
              <p className="text-sm text-gray-400 mb-2">{edu.institution}</p>
              <p className="text-sm text-gray-500 mb-4">{edu.duration}</p>
              <p className="text-gray-300 leading-relaxed">{edu.details}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

