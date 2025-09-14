import React from "react";
import { Link } from "react-router-dom";

export default function Features() {
  const features = [
    {
      icon: "📍",
      title: "Geo-tagged Hazard Reports",
      desc: "Submit hazard reports with location, photos, and videos to help responders.",
      link: "/reports",
    },
    {
      icon: "🌐",
      title: "Live Interactive Map",
      desc: "Track real-time reports and hotspots with an interactive map.",
      link: "/live-map",
    },
    {
      icon: "🤖",
      title: "AI-Powered Insights",
      desc: "Analyze social media trends and classify hazard discussions automatically.",
      link: "/insights",
    },
    {
      icon: "⚡",
      title: "Emergency Alerts",
      desc: "Monitor urgency and scale of hazards for faster decision-making.",
      link: "/settings",
    },
    {
      icon: "📈",
      title: "Predictive Forecasting",
      desc: "AI-driven risk forecasts to anticipate coastal hazards.",
      link: "/forecast",
    },
    {
      icon: "✅",
      title: "Transparency Dashboard",
      desc: "See how reports were addressed and which agencies responded.",
      link: "/transparency",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-sky-800 mb-12">
          🌊 Why CoastalWatch?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, idx) => (
            <Link
              key={idx}
              to={f.link}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition block"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg text-sky-700 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
