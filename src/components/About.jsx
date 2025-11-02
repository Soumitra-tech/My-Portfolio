import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 px-6 md:px-12 mt-16 rounded-2xl overflow-hidden 
                 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 
                 text-white shadow-2xl"
    >
      {/* ✅ Background gradient glow with pointer-events disabled */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,_#3b82f6,_transparent_50%)] pointer-events-none"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-transparent bg-clip-text 
                   bg-gradient-to-r from-cyan-400 to-indigo-500 text-center mb-8"
      >
        About Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center leading-relaxed text-gray-300"
      >
        <p className="text-lg mb-6">
          👋 Hey! I’m{" "}
          <span className="font-semibold text-cyan-400">Soumitra Mahapatra</span>, a{" "}
          <span className="text-indigo-400">Full-Stack Developer</span> (B.Tech 2026) who loves crafting 
          visually appealing and scalable web apps.
        </p>

        <motion.p
          className="text-gray-400 italic text-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          “Turning ideas into reality through clean code and creative design.”
        </motion.p>

        <p className="mt-6 text-gray-300">
          Skilled in{" "}
          <span className="text-cyan-400 font-medium">
            React, Node.js, Express, MongoDB, and JavaScript
          </span>. Constantly learning modern tools to deliver top-notch digital experiences.
        </p>

        {/* ✅ Fixed working resume button */}
        <div className="mt-8 flex justify-center relative z-50">
   <a
  href="https://drive.google.com/file/d/1_ysaFOr-6Wqh6wiFv1JPm67IHuLMQ0sD/preview"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-3 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 
             rounded-lg text-white font-semibold shadow-lg shadow-cyan-500/30 
             hover:shadow-indigo-500/50 hover:scale-110 transition-all duration-300 ease-out"
>
  🎓 View Resume
</a>

        </div>
      </motion.div>
    </section>
  );
}




