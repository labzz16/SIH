// src/pages/ReportDetails.jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import reports from "../data/reports";

export default function ReportDetails() {
  const { id } = useParams();
  const report = reports.find((r) => r.id.toString() === id);

  // Preloaded comments
  const [comments, setComments] = useState([
    { id: 1, text: "I saw this happening near the harbor. Stay safe!", author: "Ravi_K" },
    { id: 2, text: "Thanks for reporting, I’ll forward this to local authorities.", author: "Ananya" },
    { id: 3, text: "This looks serious, people nearby should move inland immediately.", author: "OceanWatch" },
    { id: 4, text: "Hope everyone is safe 🙏", author: "Maria" },
  ]);
  const [newComment, setNewComment] = useState("");

  if (!report) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold mb-4">Report Not Found</h1>
        <Link to="/reports" className="text-sky-600 hover:underline">
          Back to Reports
        </Link>
      </div>
    );
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim() === "") return;
    const comment = {
      id: comments.length + 1,
      text: newComment,
      author: "You", // Later replace with logged-in user
    };
    setComments([...comments, comment]);
    setNewComment("");
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gradient-to-br from-sky-50 to-blue-100 min-h-screen">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Banner */}
        <img
          src={report.img}
          alt={report.title}
          className="w-full h-72 object-cover"
        />

        <div className="p-6">
          {/* Title */}
          <h1 className="text-3xl font-bold text-sky-800 mb-2">
            {report.title}
          </h1>
          <p className="text-gray-600 mb-1">
            📍 {report.location} · 🕒{" "}
            {new Date(report.time).toLocaleString()}
          </p>
          <span
            className={`inline-block px-4 py-1 mt-2 text-sm rounded-full font-medium ${
              report.status === "Verified"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {report.status}
          </span>

          {/* Description */}
          <p className="mt-6 text-gray-700 leading-relaxed text-lg">
            {report.description}
          </p>

          {/* Map */}
          <div className="mt-8 bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-3">📍 Map preview</h3>
            <div className="w-full h-64 rounded-md overflow-hidden">
              <iframe
                title="map"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                src={`https://www.openstreetmap.org/export/embed.html?marker=${report.lat},${report.lng}&layer=mapnik`}
              ></iframe>
            </div>
            <p className="text-xs text-sky-600 mt-2">
              <a
                href={`https://www.openstreetmap.org/?mlat=${report.lat}&mlon=${report.lng}#map=15/${report.lat}/${report.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                View Larger Map
              </a>
            </p>
          </div>

          {/* Comments Section */}
          <div className="mt-8">
            <h3 className="font-semibold text-lg mb-3">💬 Comments</h3>

            <div className="space-y-4">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="bg-gray-50 p-3 rounded-lg shadow-sm border"
                >
                  <p className="text-gray-800">{c.text}</p>
                  <span className="text-xs text-gray-500">— {c.author}</span>
                </div>
              ))}
            </div>

            {/* Add Comment Form */}
            <form onSubmit={handleCommentSubmit} className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-grow p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-sky-500 text-white rounded-lg shadow hover:bg-sky-600 transition"
              >
                Post
              </button>
            </form>
          </div>

          {/* Back Button */}
          <div className="mt-8 flex justify-end">
            <Link
              to="/reports"
              className="px-5 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
            >
              ← Back to Reports
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
