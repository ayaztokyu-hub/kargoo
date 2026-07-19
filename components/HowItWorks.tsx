import { FileText, Sparkles, CalendarCheck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <FileText size={32} />,
      title: "Describe Your Problem",
      description:
        "Tell KarGoo about your issue in simple language. No technical knowledge is required.",
      number: "01",
    },
    {
      icon: <Sparkles size={32} />,
      title: "AI Finds the Right Worker",
      description:
        "Our AI analyzes your request and recommends the most suitable professional instantly.",
      number: "02",
    },
    {
      icon: <CalendarCheck size={32} />,
      title: "Book Instantly",
      description:
        "Choose your preferred worker, schedule the visit, and get your problem solved quickly.",
      number: "03",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-white to-green-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
            HOW IT WORKS
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            Get Help in Just 3 Simple Steps
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 leading-8">
            KarGoo makes it easy to connect with trusted professionals.
            Describe your issue, let AI recommend the right service,
            and book a verified worker in minutes.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-10 mt-20">

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative bg-white rounded-3xl border border-gray-200 shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
            >

              {/* Step Number */}
              <div className="absolute top-6 right-6 text-5xl font-extrabold text-green-100">
                {step.number}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center shadow-md">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-bold text-gray-900">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-gray-600 leading-8">
                {step.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}