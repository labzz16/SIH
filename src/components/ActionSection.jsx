// src/components/ActionSection.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function ActionSection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-sky-600 to-blue-700 text-white text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
          🚀 Ready to Take Action?
        </h2>
        <p className="text-lg md:text-xl text-blue-100 mb-10">
          Join the community in making coastal areas safer. Report hazards,
          volunteer, and spread awareness.
        </p>
        <div className="flex justify-center gap-6 flex-wrap">
          <Link
            to="/reports"
            className="px-6 py-3 bg-white text-sky-700 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition"
          >
            Submit a Report
          </Link>
          <Link
            to="/community"
            className="px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition"
          >
            Join the Community
          </Link>
        </div>
      </div>
    </section>
  );
}
