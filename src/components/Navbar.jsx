import { useState } from "react";
import { Menu, X } from "lucide-react"; // npm install lucide-react

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-xl bg-[#0a0a0a]/70 border-b border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 md:px-12 py-4">
        {/* Left: Logo + Profile */}
        <a
          href="#hero"
          className="flex items-center gap-3 group hover:scale-[1.02] transition-transform duration-300"
        >
          {/* Profile image */}
          <div className="relative">
            <img
              src="/images/soumitra.png"
              alt="Soumitra Mahapatra"
              className="w-12 h-12 rounded-full border border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] 
                         transition-transform duration-300 group-hover:rotate-3"
            />
            {/* Neon aura */}
            <div className="absolute inset-0 blur-lg bg-cyan-400/40 rounded-full animate-pulse"></div>
          </div>

          {/* Name text */}
          <h1 className="relative text-lg md:text-xl font-bold tracking-wide text-transparent bg-clip-text 
                         bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 group-hover:from-blue-400 
                         group-hover:to-cyan-300 transition-all duration-500">
            SOUMITRA MAHAPATRA  <span className="text-gray-100"></span>

            {/* Neon underline animation */}
            <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 
                             group-hover:w-full transition-all duration-500"></span>
          </h1>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-10 text-gray-300 font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative group hover:text-cyan-400 transition-colors duration-300"
            >
              {link.label}
              <span className="absolute left-0 bottom-[-5px] w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 
                               transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-cyan-400 hover:text-cyan-300 transition-all"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0a0a]/90 border-t border-cyan-400/20 backdrop-blur-lg">
          <div className="flex flex-col items-center space-y-5 py-6 text-gray-300 font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

