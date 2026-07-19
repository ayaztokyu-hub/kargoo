import { MapPin, Star, BadgeCheck, Phone } from "lucide-react";

export default function WorkerProfile() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">

      <div className="max-w-5xl mx-auto">

        {/* Profile Card */}

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Header */}

          <div className="h-40 bg-gradient-to-r from-green-600 to-emerald-500"></div>

          <div className="-mt-16 px-10">

            <div className="w-32 h-32 rounded-full bg-white shadow-lg border-4 border-white flex items-center justify-center text-5xl font-bold text-green-600">
              A
            </div>

            <h1 className="mt-6 text-4xl font-bold text-slate-900">
              Ahmed Khan
            </h1>

            <p className="text-green-600 text-xl font-semibold">
              Professional Electrician
            </p>

            <div className="flex flex-wrap gap-6 mt-8 text-slate-700">

              <div className="flex items-center gap-2">
                <MapPin size={20} />
                Quetta
              </div>

              <div className="flex items-center gap-2">
                <Star className="fill-yellow-400 text-yellow-400" size={20} />
                4.9 Rating
              </div>

              <div className="flex items-center gap-2">
                <BadgeCheck size={20} className="text-blue-600" />
                Verified
              </div>

            </div>

          </div>

          {/* Details */}

          <div className="px-10 py-10">

            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              About
            </h2>

            <p className="text-slate-600 leading-8">
              Experienced electrician with more than six years of
              residential and commercial electrical work. Fast,
              reliable and trusted by hundreds of customers.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-10">

              <div className="bg-gray-100 rounded-2xl p-6 text-center">

                <h3 className="text-3xl font-bold text-green-600">
                  6+
                </h3>

                <p className="text-slate-600 mt-2">
                  Years Experience
                </p>

              </div>

              <div className="bg-gray-100 rounded-2xl p-6 text-center">

                <h3 className="text-3xl font-bold text-green-600">
                  1200+
                </h3>

                <p className="text-slate-600 mt-2">
                  Completed Jobs
                </p>

              </div>

              <div className="bg-gray-100 rounded-2xl p-6 text-center">

                <h3 className="text-3xl font-bold text-green-600">
                  4.9★
                </h3>

                <p className="text-slate-600 mt-2">
                  Customer Rating
                </p>

              </div>

            </div>

            <button className="mt-10 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3 transition">

              <Phone size={20} />

              Book Now

            </button>

          </div>

        </div>

      </div>

    </main>
  );
}