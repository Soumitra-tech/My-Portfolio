import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-400 scroll-smooth">
      {/* Navbar with sticky effect */}
      <div className="sticky top-0 z-50 backdrop-blur-lg bg-black/50 border-b border-cyan-500/20 shadow-lg shadow-cyan-500/10">
        <Navbar />
      </div>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 space-y-32 py-16">
        {/* Sections with scroll reveal and spacing */}
        <section id="hero" className="scroll-mt-24 animate-fade-in-up">
          <Hero />
        </section>

        <section id="about" className="scroll-mt-24 animate-fade-in-up">
          <About />
        </section>

        <section id="skills" className="scroll-mt-24 animate-fade-in-up">
          <Skills />
        </section>

        <section id="experience" className="scroll-mt-24 animate-fade-in-up">
          <Experience />
        </section>

        <section id="projects" className="scroll-mt-24 animate-fade-in-up">
          <Projects />
        </section>

        <section id="education" className="scroll-mt-24 animate-fade-in-up">
          <Education />
        </section>

        <section id="certifications" className="scroll-mt-24 animate-fade-in-up">
          <Certifications />
        </section>

        <section id="contact" className="scroll-mt-24 animate-fade-in-up">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-sm text-gray-400 border-t border-cyan-500/10 bg-black/40">
        © {new Date().getFullYear()} <span className="text-cyan-400 font-semibold">Soumitra Mahapatra</span>. All rights reserved.
      </footer>
    </div>
  )
}

