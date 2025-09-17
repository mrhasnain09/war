// src/app/about/page.tsx
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white flex flex-col">
      
      {/* Navbar */}
      <header className="w-full flex justify-end p-6">
        <nav className="flex gap-4">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-4 py-2 rounded-lg bg-white/20 font-semibold transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            Contact
          </Link>
        </nav>
      </header>

      {/* Content */}
      <div className="flex flex-col items-center justify-start flex-grow px-6 py-10">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-400 animate-fade-down">
          About Our Study Store
        </h1>

        <p className="max-w-3xl text-lg text-gray-300 text-center mb-12 animate-fade-up">
          Our mission is to provide students and researchers with the best collection 
          of <span className="text-cyan-400 font-semibold">academic books, research papers, and notes</span>.  
          Whether you are preparing for exams, writing a thesis, or exploring new fields, 
          this is your go-to study hub.
        </p>

        {/* Book Types Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl animate-fade-up">
          
          <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition shadow-lg text-center">
            <h3 className="text-xl font-bold text-blue-300 mb-2">Textbooks</h3>
            <p className="text-gray-300">All academic subjects covered with updated editions.</p>
          </div>

          <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition shadow-lg text-center">
            <h3 className="text-xl font-bold text-green-300 mb-2">Research Papers</h3>
            <p className="text-gray-300">Latest research work and publications for deep learning.</p>
          </div>

          <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition shadow-lg text-center">
            <h3 className="text-xl font-bold text-pink-300 mb-2">Notes</h3>
            <p className="text-gray-300">Well-organized notes for quick revision and study guides.</p>
          </div>

          <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition shadow-lg text-center">
            <h3 className="text-xl font-bold text-yellow-300 mb-2">Magazines</h3>
            <p className="text-gray-300">Educational and science magazines for extra knowledge.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
