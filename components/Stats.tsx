import {
  Users,
  Briefcase,
  CheckCircle,
  Star,
} from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: <Users size={32} />,
      number: "500+",
      title: "Verified Workers",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <Briefcase size={32} />,
      number: "20+",
      title: "Service Categories",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <CheckCircle size={32} />,
      number: "10K+",
      title: "Jobs Completed",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: <Star size={32} />,
      number: "4.9★",
      title: "Customer Rating",
      color: "bg-yellow-100 text-yellow-500",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold text-slate-900">
            Trusted Across Pakistan
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Thousands of homeowners trust KarGoo to find
            skilled professionals for their home service needs.
          </p>

        </div>

        {/* Stats */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300 p-8 text-center"
            >

              <div
                className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${item.color}`}
              >
                {item.icon}
              </div>

              <h3 className="mt-6 text-4xl font-bold text-slate-900">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-600">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}