import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const alertData = [
  { day: "Mon", alerts: 5 },
  { day: "Tue", alerts: 8 },
  { day: "Wed", alerts: 3 },
  { day: "Thu", alerts: 6 },
  { day: "Fri", alerts: 10 },
  { day: "Sat", alerts: 12 },
  { day: "Sun", alerts: 7 },
];

export default function Settings() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-sky-800 mb-6">⚡ Emergency Alerts</h1>
      <p className="text-gray-700 mb-8">
        Real-time alerts keep communities informed and safe. See how many alerts were triggered this week.
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-sky-700 mb-4">Weekly Alerts</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={alertData}>
            <defs>
              <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="alerts" stroke="#0284c7" fillOpacity={1} fill="url(#colorAlerts)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
