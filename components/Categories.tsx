import {
  Zap,
  Wrench,
  Paintbrush,
  Hammer,
  Wind,
  BrushCleaning,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Electrician",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
    jobs: "120+ Workers",
  },
  {
    name: "Plumber",
    icon: Wrench,
    color: "bg-blue-100 text-blue-600",
    jobs: "95+ Workers",
  },
  {
    name: "Painter",
    icon: Paintbrush,
    color: "bg-pink-100 text-pink-600",
    jobs: "60+ Workers",
  },
  {
    name: "Carpenter",
    icon: Hammer,
    color: "bg-orange-100 text-orange-600",
    jobs: "75+ Workers",
  },
  {
    name: "AC Repair",
    icon: Wind,
    color: "bg-cyan-100 text-cyan-600",
    jobs: "45+ Workers",
  },
  {
    name: "Cleaning",
    icon: BrushCleaning,
    color: "bg-green-100 text-green-600",
    jobs: "80+ Workers",
  },
];

export default function Categories() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold text-slate-900">
            Explore Service Categories
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Choose from our most popular home services.
            Every professional on KarGoo is verified and reviewed.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 p-8 hover:-translate-y-2"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${category.color}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {category.name}
                </h3>

                <p className="mt-2 text-slate-500">
                  {category.jobs}
                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-green-600 group-hover:gap-4 transition-all">
                  View Workers
                  <ArrowRight size={18} />
                </button>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}