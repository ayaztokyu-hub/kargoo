"use client";

import { Search, MapPin, Briefcase } from "lucide-react";

export default function SearchBar() {
  return (
    <section className="bg-white py-14 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-slate-900">
            Find Your Perfect Worker
          </h2>

          <p className="mt-3 text-lg text-slate-600">
            Search trusted professionals by service or location.
          </p>
        </div>

        {/* Search Box */}

        <div className="bg-white border border-gray-200 rounded-3xl shadow-xl p-6">

          <div className="grid lg:grid-cols-4 gap-5">

            {/* Service */}

            <div className="relative">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Electrician, Plumber..."
                className="w-full rounded-xl border border-gray-300 bg-white py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none transition"
              />

            </div>

            {/* Location */}

            <div className="relative">

              <MapPin
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Your Location"
                className="w-full rounded-xl border border-gray-300 bg-white py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none transition"
              />

            </div>

            {/* Category */}

            <div className="relative">

              <Briefcase
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-4 pl-12 pr-4 text-slate-900 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none transition"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Category
                </option>
                <option>Electrician</option>
                <option>Plumber</option>
                <option>Painter</option>
                <option>Carpenter</option>
                <option>Cleaner</option>
                <option>AC Repair</option>
              </select>

            </div>

            {/* Button */}

            <button className="rounded-xl bg-green-600 py-4 font-semibold text-white shadow-lg transition hover:bg-green-700">
              Search Workers
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}