import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const forecastData = [
  { day: "Mon", risk: 20 },
  { day: "Tue", risk: 35 },
  { day: "Wed", risk: 50 },
  { day: "Thu", risk: 30 },
  { day: "Fri", risk: 70 },
  { day: "Sat", risk: 80 },
  { day: "Sun", risk: 60 },
];

export default function Forecast() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-sky-800 mb-6">📈 Predictive Forecasting</h1>
      <p className="text-gray-700 mb-8">
        AI-driven forecasts predict hazards like flooding, erosion, and storm surges for the coming days.
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-sky-700 mb-4">Weekly Risk Forecast</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="risk" stroke="#0284c7" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
