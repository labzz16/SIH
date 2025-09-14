import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const responseData = [
  { agency: "Coast Guard", reports: 120 },
  { agency: "Disaster Mgmt", reports: 95 },
  { agency: "Local Police", reports: 75 },
  { agency: "Volunteers", reports: 60 },
];

export default function Transparency() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-sky-800 mb-6">✅ Transparency Dashboard</h1>
      <p className="text-gray-700 mb-8">
        See which agencies responded to hazard reports and how quickly they took action.
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-sky-700 mb-4">Agency Response Comparison</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={responseData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="agency" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="reports" fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
