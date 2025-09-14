import React from "react";

export default function FooterStats() {
  return (
    <footer className="bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-500 text-white mt-12">
      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto py-12 px-6 text-center">
        {[
          { label: "Active Reports", value: "1,247" },
          { label: "Monitored Areas", value: "89" },
          { label: "Community Members", value: "15,892" },
          { label: "Early Warnings", value: "156" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white/90 rounded-xl p-6 shadow-lg"
          >
            <p className="text-3xl font-extrabold text-sky-700">{item.value}</p>
            <p className="text-sm text-gray-700">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Footer bottom */}
      <div className="border-t border-white/20 mt-8 py-6 text-center text-sm">
        <p className="mb-2">© 2025 Sea Sentinel. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a
            href="https://www.privacypolicies.com/live/example"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-200 transition"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.termsofservicegenerator.net/live/example"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-200 transition"
          >
            Terms of Service
          </a>
          <a
            href="mailto:support@coastalwatch.com"
            className="text-white hover:text-gray-200 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
