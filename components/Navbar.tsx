"use client";

import Link from "next/link";

export default function Navbar() {
  const navLinks = [
    "Home",
    "Services",
    "How It Works",
    "AI Assistant",
    "Contact",
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
              K
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">
                Kar<span className="text-green-600">Goo</span>
              </h1>

              <p className="text-xs text-gray-500 -mt-1">
                AI Home Services
              </p>
            </div>

          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-10">

            {navLinks.map((item) => (
              <Link
                key={item}
                href="#"
                className="text-gray-600 font-medium hover:text-green-600 transition duration-300"
              >
                {item}
              </Link>
            ))}

          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            <button className="hidden md:block px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition duration-300 shadow-lg hover:shadow-xl">
              Find Worker
            </button>

            {/* Mobile Button */}
            <button className="md:hidden text-3xl text-gray-700">
              ☰
            </button>

          </div>

        </div>

      </div>
    </header>
  );
}