import { workers } from "@/data/workers";
import Link from "next/link";
import {
  Star,
  MapPin,
  BadgeCheck,
  Briefcase,
} from "lucide-react";

export default function WorkerList() {
  return (
    <section className="bg-gray-50 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="mb-12">

          <h2 className="text-4xl font-bold text-slate-900">
            Available Workers
          </h2>

          <p className="mt-3 text-lg text-slate-600">
            Browse trusted professionals near you.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {workers.map((worker) => (

            <div
              key={worker.id}
              className="bg-white rounded-3xl shadow-lg border border-gray-200 hover:shadow-2xl transition p-6"
            >

              <div className="flex items-center gap-4">

                <div className="w-16 h-16 rounded-full bg-green-600 text-white flex items-center justify-center text-2xl font-bold">
                  {worker.name.charAt(0)}
                </div>

                <div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {worker.name}
                  </h3>

                  <p className="text-green-600 font-medium">
                    {worker.profession}
                  </p>

                </div>

              </div>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between">

                  <span className="flex items-center gap-2 text-slate-600">
                    <MapPin size={18} />
                    {worker.city}
                  </span>

                  <span className="font-semibold text-slate-900">
                    {worker.experience}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="flex items-center gap-2">
                    <Star
                      size={18}
                      className="text-yellow-500 fill-yellow-500"
                    />
                    <span className="font-semibold text-slate-900">
                      {worker.rating}
                    </span>
                  </span>

                  <span className="font-bold text-green-600">
                    {worker.price}
                  </span>

                </div>

                <div className="flex items-center gap-2 text-blue-600">

                  <BadgeCheck size={18} />

                  Verified Worker

                </div>

                <div className="flex items-center gap-2 text-slate-600">

                  <Briefcase size={18} />

                  Available Today

                </div>

              </div>
              <Link href={`/workers/${worker.id}`}>
  <button className="mt-8 w-full rounded-xl bg-green-600 hover:bg-green-700 py-3 text-white font-semibold transition">
    View Profile
  </button>
</Link>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}