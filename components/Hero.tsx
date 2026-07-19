import { ArrowRight, Sparkles, Users, Star, Briefcase } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-green-50 via-white to-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium text-sm">
              <Sparkles size={16} />
              AI Powered Home Services
            </div>

            {/* Heading */}
            <h1 className="mt-8 text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Find Trusted
              <span className="text-green-600"> Local Workers </span>
              Within Minutes
            </h1>

            {/* Description */}
            <p className="mt-8 text-lg text-slate-600 leading-8">
              KarGoo uses Artificial Intelligence to connect you with
              verified electricians, plumbers, painters, carpenters,
              cleaners and other skilled professionals across Pakistan.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg">
                Find Worker
                <ArrowRight size={20} />
              </button>

              <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition">
                Try AI Assistant
              </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-8 mt-16">
              <div>
                <h2 className="text-3xl font-bold text-green-600">500+</h2>
                <p className="mt-2 text-slate-600">Verified Workers</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-amber-500">4.9★</h2>
                <p className="mt-2 text-slate-600">Average Rating</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-blue-600">10K+</h2>
                <p className="mt-2 text-slate-600">Jobs Completed</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative">
            <div className="rounded-3xl bg-gradient-to-br from-green-100 to-green-200 p-10 shadow-2xl">
              <div className="rounded-2xl bg-white p-8 shadow-lg">
                {/* Worker */}
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white">
                    <Users size={30} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      Ahmed Khan
                    </h3>

                    <p className="text-green-600 font-medium">
                      Professional Electrician
                    </p>
                  </div>
                </div>

                {/* Information */}
                <div className="mt-8 space-y-6">

                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <span className="font-medium text-slate-600">
                      Experience
                    </span>

                    <span className="text-lg font-bold text-green-600">
                      6 Years
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <span className="font-medium text-slate-600">
                      Rating
                    </span>

                    <div className="flex items-center gap-2">
                      <Star
                        size={18}
                        className="fill-yellow-400 text-yellow-400"
                      />

                      <span className="font-bold text-slate-900">
                        4.9
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <span className="font-medium text-slate-600">
                      Completed Jobs
                    </span>

                    <span className="text-lg font-bold text-blue-600">
                      1,240
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-600">
                      Service
                    </span>

                    <div className="flex items-center gap-2 text-purple-600 font-semibold">
                      <Briefcase size={18} />
                      <span>Electrical Repair</span>
                    </div>
                  </div>
                </div>

                {/* Button */}
                <button className="mt-10 w-full rounded-xl bg-green-600 py-4 font-semibold text-white transition hover:bg-green-700 shadow-lg">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}