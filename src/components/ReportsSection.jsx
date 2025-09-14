import React from "react";
import { Link } from "react-router-dom";

export default function ReportsSection() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-sky-800 mb-10">
          📢 Latest Hazard Reports
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Stay updated with recent hazard reports from the community and
          agencies in real-time.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <img
              src="/images/flooding.jpg"
              alt="Flooding"
              className="w-full h-40 object-cover"
            />
            <div className="p-5 text-left">
              <h3 className="font-bold text-lg text-sky-700 mb-2">🌊 Flooding</h3>
              <p className="text-gray-600 text-sm">
                Heavy flooding near Marina Beach. Evacuation underway.
              </p>
              <Link
                to="/reports/1"
                className="text-sky-600 text-sm hover:underline"
              >
                View Details →
              </Link>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <img
              src="/images/erosion.jpg"
              alt="Erosion"
              className="w-full h-40 object-cover"
            />
            <div className="p-5 text-left">
              <h3 className="font-bold text-lg text-sky-700 mb-2">🌴 Coastal Erosion</h3>
              <p className="text-gray-600 text-sm">
                Sand erosion threatening infrastructure near fishing harbor.
              </p>
              <Link
                to="/reports/2"
                className="text-sky-600 text-sm hover:underline"
              >
                View Details →
              </Link>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <img
              src="/images/tsunami.jpg"
              alt="Tsunami"
              className="w-full h-40 object-cover"
            />
            <div className="p-5 text-left">
              <h3 className="font-bold text-lg text-sky-700 mb-2">📢 Tsunami Alert</h3>
              <p className="text-gray-600 text-sm">
                Tsunami warning issued along eastern coast. Evacuate immediately.
              </p>
              <Link
                to="/reports/3"
                className="text-sky-600 text-sm hover:underline"
              >
                View Details →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            to="/reports"
            className="px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition"
          >
            Explore All Reports →
          </Link>
        </div>
      </div>
    </section>
  );
}
