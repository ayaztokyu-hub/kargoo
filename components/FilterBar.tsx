"use client";

import { Filter } from "lucide-react";

export default function FilterBar() {
  return (
    <section className="bg-white px-6 py-8">
      <div className="max-w-7xl mx-auto">

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-md">

          <div className="flex items-center gap-2 mb-6">
            <Filter className="text-green-600" size={22} />
            <h2 className="text-2xl font-bold text-slate-900">
              Filter Workers
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {/* Rating */}

            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Minimum Rating
              </label>

              <select
                className="w-full rounded-xl border border-gray-300 bg-white text-slate-900 px-4 py-3 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none"
                defaultValue=""
              >
                <option value="">Any Rating</option>
                <option>5 Stars</option>
                <option>4 Stars & Above</option>
                <option>3 Stars & Above</option>
              </select>
            </div>

            {/* Price */}

            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Price Range
              </label>

              <select
                className="w-full rounded-xl border border-gray-300 bg-white text-slate-900 px-4 py-3 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none"
                defaultValue=""
              >
                <option value="">Any Price</option>
                <option>Under Rs.500</option>
                <option>Rs.500 - Rs.1000</option>
                <option>Above Rs.1000</option>
              </select>
            </div>

            {/* Experience */}

            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Experience
              </label>

              <select
                className="w-full rounded-xl border border-gray-300 bg-white text-slate-900 px-4 py-3 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none"
                defaultValue=""
              >
                <option value="">Any Experience</option>
                <option>1+ Years</option>
                <option>3+ Years</option>
                <option>5+ Years</option>
                <option>10+ Years</option>
              </select>
            </div>

            {/* Verified */}

            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Verification
              </label>

              <select
                className="w-full rounded-xl border border-gray-300 bg-white text-slate-900 px-4 py-3 focus:border-green-600 focus:ring-4 focus:ring-green-100 outline-none"
                defaultValue=""
              >
                <option value="">All Workers</option>
                <option>Verified Only</option>
              </select>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}