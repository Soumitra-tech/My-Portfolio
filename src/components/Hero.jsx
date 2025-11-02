import { motion } from "framer-motion";
import { Github, Linkedin, Send } from "lucide-react"; // npm install framer-motion lucide-react

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center text-center py-32 px-6 overflow-hidden"
    >
      {/* Background glowing orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[28rem] h-[28rem] bg-cyan-400/25 rounded-full blur-3xl top-20 left-10 animate-pulse"></div>
        <div className="absolute w-[32rem] h-[32rem] bg-indigo-500/25 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>
      </div>

      {/* Profile image with glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative mb-8"
      >
        <img
          src="/images/soumitra.png"
          alt="Soumitra Mahapatra"
          className="w-36 h-36 rounded-full border-4 border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.5)] object-cover"
        />
        <div className="absolute inset-0 blur-2xl bg-cyan-400/40 rounded-full -z-10 animate-pulse"></div>
      </motion.div>

      {/* Main title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent"
      >
        Hi, I’m{" "}
        <span className="text-white drop-shadow-md">Soumitra 🚀</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed"
      >
        I’m a <span className="font-semibold text-cyan-400">Full-Stack MERN Developer</span> passionate
        about crafting elegant, efficient, and user-focused digital solutions.
      </motion.p>

      {/* Buttons Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="mt-10 flex flex-wrap justify-center gap-6"
      >
        {/* GitHub */}
        <a
          href="https://github.com/Soumitra-tech"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 border border-cyan-400 text-cyan-300 font-semibold shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300"
        >
          <Github size={20} /> GitHub
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/soumitra-mahapatra1/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-105 transition-all duration-300"
        >
          <Linkedin size={20} /> LinkedIn
        </a>
       
      </motion.div>
    </section>
  );
}



