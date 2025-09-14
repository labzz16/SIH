// src/components/Hero.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReportModel from "./ReportModel";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-500 text-white">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
      
      <div className="relative z-10 text-center py-24 px-6 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Unified Coastal Hazard <br /> Monitoring Platform
        </h1>
        <p className="mt-6 text-lg max-w-3xl mx-auto opacity-90">
          Empowering citizens, residents, volunteers, and disaster managers to
          report and monitor hazardous ocean events in real-time.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          {/* Emergency Hazard Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-4 rounded-xl bg-red-600 text-white font-bold text-lg shadow-[0_0_20px_rgba(239,68,68,0.8)] hover:bg-red-700 hover:shadow-[0_0_30px_rgba(239,68,68,1)] transition-all animate-pulse"
          >
            🚨 Report Hazard
          </button>

          {/* Live Map Button */}
          <Link
            to="/live-map"
            className="px-6 py-3 rounded-xl bg-white text-sky-700 font-semibold shadow-lg hover:bg-gray-100 transition"
          >
            🌍 View Live Map
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-16 pb-16 px-6">
        {[
          { label: "Active Reports", value: "1,247" },
          { label: "Monitored Areas", value: "89" },
          { label: "Community Members", value: "15,892" },
          { label: "Early Warnings", value: "156" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white/90 backdrop-blur-lg text-gray-800 rounded-2xl p-6 shadow-lg text-center"
          >
            <p className="text-3xl font-extrabold text-sky-600">{item.value}</p>
            <p className="text-sm font-medium">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Report Modal */}
      {isModalOpen && <ReportModel onClose={() => setIsModalOpen(false)} />}
    </section>
  );
}
