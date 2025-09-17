// src/app/contact/page.tsx
import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white flex flex-col">
      
      {/* Navbar */}
      <header className="w-full flex justify-end p-6">
        <nav className="flex gap-4">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition font-semibold"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition font-semibold"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-lg bg-white/20 font-semibold"
          >
            Contact
          </Link>
        </nav>
      </header>

      {/* Content */}
      <div className="flex flex-col items-center justify-center flex-grow px-6">
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500 animate-fade-down">
          Get in Touch
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-300 mb-10 animate-fade-down delay-200 text-center max-w-2xl">
          Have questions, feedback, or suggestions? Fill the form below and we will respond as soon as possible.
        </p>

        {/* Contact Form */}
        <form className="w-full max-w-lg bg-white/10 p-8 rounded-2xl shadow-lg space-y-6 animate-fade-up">
          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">Your Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 font-medium">Your Message</label>
            <textarea
              rows={4}
              placeholder="Type your message..."
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-green-500 to-cyan-600 hover:from-green-600 hover:to-cyan-700 rounded-lg font-semibold shadow-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
