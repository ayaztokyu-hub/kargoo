import {
  ShieldCheck,
  Clock3,
  Sparkles,
  Star,
} from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      icon: <ShieldCheck size={36} />,
      title: "Verified Workers",
      description:
        "Every professional is verified to ensure quality, trust, and safety.",
    },
    {
      icon: <Clock3 size={36} />,
      title: "Fast Response",
      description:
        "Get matched with nearby workers within minutes whenever you need help.",
    },
    {
      icon: <Sparkles size={36} />,
      title: "AI Recommendations",
      description:
        "Our AI understands your problem and recommends the right professional instantly.",
    },
    {
      icon: <Star size={36} />,
      title: "Top Rated Services",
      description:
        "Choose experienced workers with excellent ratings and customer reviews.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
            WHY CHOOSE KARGOO
          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">
            Built for Speed, Trust & Simplicity
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            KarGoo combines AI with trusted local professionals to make
            home services faster, safer and easier than ever.
          </p>
        </div>

        {/* Benefit Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-green-50 rounded-3xl p-8 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white shadow flex items-center justify-center text-green-600">
                {benefit.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                {benefit.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {benefit.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}