"use client";

import { useState } from "react";
import {
  Sparkles,
  Search,
  Wrench,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function AIAnalyzer() {
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyzeProblem() {
    if (!problem.trim()) {
      alert("Please describe your problem.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          problem,
        }),
      });

      const data = await response.json();

      if (data.result) {
        setResult(data.result);
      } else {
        setResult(data.error || "No recommendation received.");
      }
    } catch (error) {
      console.error(error);
      setResult("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <section className="bg-gradient-to-b from-white via-green-50/40 to-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-700 font-semibold">
            <Sparkles size={18} />
            AI Powered Assistant
          </div>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            Let AI Find The Perfect Worker
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-8">
            Describe your home problem in your own words.
            KarGoo AI will instantly recommend the right
            professional for the job.
          </p>

        </div>

        {/* Main Card */}

        <div className="mt-16 grid lg:grid-cols-2 gap-10">

          {/* LEFT */}

          <div className="rounded-3xl bg-white shadow-2xl border border-green-100 p-8">

            <h3 className="text-2xl font-bold text-slate-900">
              Describe Your Problem
            </h3>

            <p className="mt-2 text-slate-600">
              Be as detailed as possible for better AI recommendations.
            </p>

            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Example: My bathroom tap has been leaking for two days and water keeps flowing continuously. I need someone to repair it today."
              className="mt-8 h-52 w-full rounded-2xl border border-gray-200 bg-gray-50 p-5 text-slate-700 placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none resize-none transition"
            />

            <button
              onClick={analyzeProblem}
              disabled={loading}
              className="mt-8 w-full rounded-2xl bg-green-600 py-4 text-white font-semibold flex items-center justify-center gap-3 hover:bg-green-700 transition shadow-lg disabled:opacity-50"
            >
              <Sparkles size={22} />

              {loading ? "Analyzing..." : "Analyze With AI"}

              <ArrowRight size={20} />
            </button>

          </div>

          {/* RIGHT */}

          <div className="rounded-3xl bg-gradient-to-br from-green-600 to-emerald-700 text-white p-8 shadow-2xl">

            <div className="flex items-center gap-3">

              <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">

                <Search size={28} />

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  AI Recommendation
                </h3>

                <p className="text-green-100">
                  Live AI Response
                </p>

              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-white/10 backdrop-blur-md p-6">

              <div className="flex items-center gap-3">

                <Wrench />

                <h4 className="text-xl font-semibold">
                  Recommended Worker
                </h4>

              </div>

              <p className="mt-4 leading-8 text-green-50 whitespace-pre-line">
                {result || "Describe your problem and click 'Analyze With AI'."}
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">

                  <ShieldCheck size={20} />

                  Verified Worker Available

                </div>

                <div className="flex items-center gap-3">

                  ⭐ Average Rating: 4.9/5

                </div>

                <div className="flex items-center gap-3">

                  📍 Available Near Your Location

                </div>

                <div className="flex items-center gap-3">

                  💰 Estimated Visit Fee: AI Estimated

                </div>

              </div>

            </div>

            <button className="mt-8 w-full rounded-2xl bg-white text-green-700 py-4 font-bold hover:bg-green-50 transition">

              View Recommended Workers

            </button>

          </div>

        </div>

      </div>
    </section>
  );
}