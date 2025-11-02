import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Student Developer — Personal Projects",
      duration: "2023 – Present",
      description:
        "Built and deployed full-stack MERN applications including a Food Ordering System, GitHub Jobs Pro, and AI Virtual Interviewer. Designed secure REST APIs, authentication, and responsive UIs.",
      skills: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS"],
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-20 px-6 md:px-12 mt-16 rounded-2xl bg-gradient-to-br from-white via-gray-50 to-gray-100 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.1),_transparent_70%)]"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500"
      >
        Experience
      </motion.h2>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-500 to-cyan-500 opacity-50"></div>

        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className={`relative mb-10 md:w-1/2 ${
              i % 2 === 0 ? "md:ml-auto md:pl-10" : "md:mr-auto md:pr-10 text-right"
            }`}
          >
            {/* Circle marker */}
            <div
              className="absolute left-1 md:left-1/2 transform md:-translate-x-1/2 bg-indigo-500 w-4 h-4 rounded-full border-4 border-white shadow-md"
            ></div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-lg text-gray-900">{exp.title}</h3>
              </div>
              <p className="text-sm text-gray-500 mb-3">{exp.duration}</p>
              <p className="text-gray-700 leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

