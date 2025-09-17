// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white flex flex-col">
      
      {/* Navbar */}
      <header className="w-full flex justify-end p-6">
        <nav className="flex gap-4">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-white/20 font-semibold transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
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
      <div className="flex flex-col items-center justify-center flex-grow px-6">
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 animate-fade-down text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Explore Knowledge, Unlock Your Future
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-300 mb-12 animate-fade-down delay-200 text-center">
          A digital library for books, research papers & academic resources
        </p>

        {/* Start Button */}
        <Link
          href="/about"
          className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl shadow-lg transition font-semibold text-lg animate-fade-up"
        >
          Start Now
        </Link>

        {/* Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 w-full max-w-6xl mt-16 animate-fade-up">
          
          {/* Left Side (Text) */}
          <div className="flex-1 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-300">Your Study Companion</h2>
            <p className="text-lg leading-relaxed text-gray-200">
              Discover a wide collection of{" "}
              <span className="text-cyan-400 font-semibold">educational books, research papers, and notes</span> 
              curated to help students and researchers achieve their academic goals.
            </p>
          </div>

          {/* Right Side (Image) */}
          <div className="flex-1 flex justify-center">
            <img
              src="/book.jpg"
              alt="Books Store"
              className="w-80 h-80 object-cover rounded-2xl shadow-2xl hover:scale-105 transition-transform"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
