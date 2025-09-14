import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import FooterStats from "./components/FooterStats";

import Dashboard from "./pages/Dashboard";
import LiveMap from "./pages/LiveMap";
import Reports from "./pages/Reports";
import ReportDetails from "./pages/ReportDetails";
import Community from "./pages/Community";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Insights from "./pages/Insights";
import Forecast from "./pages/Forecast";
import Transparency from "./pages/Transparency";
import Settings from "./pages/Settings";

function App() {
  useEffect(() => {
    document.title = "CoastalWatch — Prototype";
  }, []);

  return (
    <Router>
      <div className="font-sans bg-gray-50 min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/live-map" element={<LiveMap />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/:id" element={<ReportDetails />} />
            <Route path="/community" element={<Community />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/transparency" element={<Transparency />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>

        {/* Footer */}
        <FooterStats />
      </div>
    </Router>
  );
}

export default App;
