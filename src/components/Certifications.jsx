import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certifications() {
  const certs = [
    {
      name: "Career Essentials in Data Analysis",
      org: "Microsoft & LinkedIn",
      year: "2024",
    },
    {
      name: "Effective Communication",
      org: "Coursera",
      year: "2023",
    },
    {
      name: "AWS Architecture Job Simulation",
      org: "AWS Skill Builder",
      year: "2024",
    },
  ];

  return (
    <section
      id="certifications"
      className="relative py-20 px-6 md:px-12 mt-16 rounded-2xl bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden"
    >
      {/* Subtle glowing background */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),_transparent_60%)]"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500"
      >
        Certifications
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto relative z-10">
        {certs.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-indigo-200 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-6 h-6 text-indigo-600" />
              <h3 className="font-semibold text-lg text-gray-800">
                {c.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600">
              {c.org} • <span className="text-indigo-500">{c.year}</span>
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 mt-12 italic"
      >
        Always learning, always growing 📚
      </motion.p>
    </section>
  );
}

