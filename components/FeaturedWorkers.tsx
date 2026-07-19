import {
  MapPin,
  Star,
  Briefcase,
  ArrowRight,
} from "lucide-react";

const workers = [
  {
    name: "Ahmed Khan",
    profession: "Electrician",
    location: "Quetta",
    experience: "6 Years",
    rating: "4.9",
    price: "Rs.800",
  },
  {
    name: "Ali Raza",
    profession: "Plumber",
    location: "Quetta",
    experience: "4 Years",
    rating: "4.8",
    price: "Rs.700",
  },
  {
    name: "Bilal Ahmed",
    profession: "Painter",
    location: "Quetta",
    experience: "8 Years",
    rating: "5.0",
    price: "Rs.900",
  },
];

export default function FeaturedWorkers() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center">

          <h2 className="text-4xl font-bold text-slate-900">
            Featured Professionals
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Meet some of our top-rated professionals trusted by homeowners.
          </p>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {workers.map((worker, index) => (

            <div
              key={index}
              className="rounded-3xl border border-gray-200 bg-white shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
            >

              {/* Top Banner */}

              <div className="h-24 bg-gradient-to-r from-green-500 to-emerald-600"></div>

              {/* Avatar */}

              <div className="-mt-10 flex justify-center">

                <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center text-3xl font-bold text-green-600 border-4 border-white">
                  {worker.name.charAt(0)}
                </div>

              </div>

              {/* Info */}

              <div className="p-6 text-center">

                <h3 className="text-2xl font-bold text-slate-900">
                  {worker.name}
                </h3>

                <p className="text-green-600 font-semibold mt-1">
                  {worker.profession}
                </p>

                <div className="mt-6 space-y-4 text-left">

                  <div className="flex justify-between items-center">

                    <div className="flex items-center gap-2 text-slate-600">

                      <MapPin size={18} />

                      {worker.location}

                    </div>

                    <span className="font-semibold">
                      {worker.experience}
                    </span>

                  </div>

                  <div className="flex justify-between items-center">

                    <div className="flex items-center gap-2">

                      <Star
                        className="text-yellow-500 fill-yellow-500"
                        size={18}
                      />

                      <span>{worker.rating}</span>

                    </div>

                    <span className="text-green-600 font-bold">
                      {worker.price}
                    </span>

                  </div>

                  <div className="flex items-center gap-2 text-slate-600">

                    <Briefcase size={18} />

                    Verified Professional

                  </div>

                </div>

                <button className="mt-8 w-full rounded-xl bg-green-600 hover:bg-green-700 text-white py-3 font-semibold transition flex justify-center items-center gap-2">

                  View Profile

                  <ArrowRight size={18} />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}