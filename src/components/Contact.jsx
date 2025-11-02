import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 px-6 md:px-12 mt-16 rounded-2xl overflow-hidden 
                 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 
                 text-white shadow-2xl text-center z-20"
    >
      {/* Background gradient accent */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_bottom_right,_#3b82f6,_transparent_50%)]"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-4xl font-extrabold text-transparent bg-clip-text 
                   bg-gradient-to-r from-cyan-400 to-indigo-500 mb-8 z-10"
      >
        Let’s Connect 🚀
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative text-gray-300 max-w-xl mx-auto leading-relaxed z-10"
      >
        I’m always open to discussing new projects, creative ideas, or
        opportunities to be part of your vision. Let’s build something great together!
      </motion.p>

      {/* ✅ Say Hello Button */}
      <div className="relative mt-10 flex justify-center z-10">
        <a
          href="mailto:anshumahapatra100@gmail.com"
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-indigo-500 
                     rounded-lg text-white font-semibold shadow-lg 
                     hover:scale-105 transition-transform duration-300 hover:shadow-cyan-400/40"
        >
          Say Hello 👋
        </a>
      </div>

      {/* ✅ Contact Info (Email + Phone) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="relative mt-8 text-gray-300 space-y-2 text-lg z-10"
      >
        <p>
          📧 Email:{" "}
          <a
            href="mailto:anshumahapatra100@gmail.com"
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            anshumahapatra100@gmail.com
          </a>
        </p>
        <p>
          📞 Phone:{" "}
          <a
            href="tel:+919639352434"
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            +91 96393524342
          </a>
        </p>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="relative mt-12 text-gray-500 text-sm z-10"
      >
        © {new Date().getFullYear()} Soumitra Mahapatra. All rights reserved.
      </motion.p>
    </section>
  );
}



