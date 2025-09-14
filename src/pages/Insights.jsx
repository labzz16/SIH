import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Flooding", value: 40 },
  { name: "Erosion", value: 25 },
  { name: "Tsunami", value: 20 },
  { name: "Storm Surge", value: 15 },
];

const COLORS = ["#0284c7", "#0ea5e9", "#38bdf8", "#7dd3fc"];

export default function Insights() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-sky-800 mb-6">🤖 AI-Powered Insights</h1>
      <p className="text-gray-700 mb-8">
        Our AI analyzes online discussions to identify hazard-related activity. This helps 
        communities prepare better with real-time awareness.
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-sky-700 mb-4">Hazard Mentions Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {data.map((entry, idx) => (
                <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
