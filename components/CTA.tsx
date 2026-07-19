import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 p-12 lg:p-20 text-white shadow-2xl">

          {/* Background Circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-white/10 blur-3xl"></div>

          <div className="relative z-10 text-center max-w-3xl mx-auto">

            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles size={18} />
              Ready to Get Started?
            </div>

            <h2 className="mt-8 text-4xl lg:text-6xl font-bold leading-tight">
              Find Trusted Workers
              <br />
              In Just Minutes
            </h2>

            <p className="mt-6 text-lg text-green-100 leading-8">
              Whether you need an electrician, plumber, painter,
              cleaner or carpenter, KarGoo connects you with
              verified professionals instantly using AI.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <button className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold transition flex items-center gap-2 shadow-lg">
                Find Worker
                <ArrowRight size={20} />
              </button>

              <button className="border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-green-700 transition">
                Try AI Assistant
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}