import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ahmed Khan",
      city: "Quetta",
      review:
        "KarGoo helped me find an electrician within 20 minutes. The service was fast and professional.",
    },
    {
      name: "Sara Ali",
      city: "Islamabad",
      review:
        "I simply described my plumbing issue and the AI recommended the perfect worker. Amazing experience!",
    },
    {
      name: "Usman Shah",
      city: "Lahore",
      review:
        "The booking process was incredibly easy. I highly recommend KarGoo for home services.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
            CUSTOMER REVIEWS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">
            What Our Customers Say
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Thousands of homeowners trust KarGoo to connect them with
            skilled and verified professionals.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((user) => (
            <div
              key={user.name}
              className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>

              {/* Review */}
              <p className="mt-6 text-gray-600 leading-8 italic">
                "{user.review}"
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-xl">
                  {user.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">
                    {user.name}
                  </h4>

                  <p className="text-gray-500">
                    {user.city}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}