// src/pages/Reports.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import reportsData from "../data/reports";

export default function Reports() {
  const [reports, setReports] = useState(reportsData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const [newReport, setNewReport] = useState({
    title: "",
    description: "",
    category: "🌊 Flooding",
    img: null,
    status: "Pending",
    location: "Unknown",
    time: new Date().toISOString(),
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setPreviewImage(imgUrl);
      setNewReport({ ...newReport, img: imgUrl });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setReports([
      {
        ...newReport,
        id: reports.length + 1,
        lat: 12.9,
        lng: 80.2,
        img: newReport.img || "/images/default.jpg",
      },
      ...reports,
    ]);
    setIsModalOpen(false);
    setPreviewImage(null);
    setNewReport({
      title: "",
      description: "",
      category: "🌊 Flooding",
      img: null,
      status: "Pending",
      location: "Unknown",
      time: new Date().toISOString(),
    });
  };

  return (
    <div className="p-8 bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200 min-h-screen">
      <h1 className="text-4xl font-extrabold text-sky-800 mb-10 text-center drop-shadow-md">
        🌐 Hazard Reports
      </h1>

      {/* Report Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reports.map((report) => (
          <motion.div
            key={report.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={report.img || "/images/default.jpg"}
              alt={report.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-5">
              <h2 className="font-bold text-xl text-sky-700 mb-2">
                {report.title}
              </h2>
              <p className="text-gray-600 text-sm line-clamp-3">
                {report.description}
              </p>
              <div className="flex justify-between items-center mt-4">
                <span
                  className={`px-3 py-1 text-xs rounded-full ${
                    report.status === "Verified"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {report.status}
                </span>
                <Link
                  to={`/reports/${report.id}`}
                  className="text-sky-600 text-sm font-semibold hover:underline"
                >
                  Details →
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Add Button */}
      <motion.button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-sky-500 to-blue-600 text-white p-5 rounded-full shadow-lg hover:shadow-2xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <FaPlus size={24} />
      </motion.button>

      {/* Modal for Adding Reports */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-sky-700 mb-6 text-center">
                📝 New Report
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  placeholder="Report Title"
                  value={newReport.title}
                  onChange={(e) =>
                    setNewReport({ ...newReport, title: e.target.value })
                  }
                  className="w-full p-3 border rounded-lg"
                />
                <textarea
                  placeholder="Description"
                  value={newReport.description}
                  onChange={(e) =>
                    setNewReport({ ...newReport, description: e.target.value })
                  }
                  rows="4"
                  className="w-full p-3 border rounded-lg"
                />
                <select
                  value={newReport.category}
                  onChange={(e) =>
                    setNewReport({ ...newReport, category: e.target.value })
                  }
                  className="w-full p-3 border rounded-lg"
                >
                  <option>🌊 Flooding</option>
                  <option>🏖️ Coastal Damage</option>
                  <option>📢 Tsunami Alert</option>
                  <option>🌴 Erosion</option>
                </select>

                {/* File Upload */}
                <div className="border-2 border-dashed border-sky-300 rounded-xl p-6 text-center bg-sky-50 hover:bg-sky-100 transition cursor-pointer">
                  <label className="block text-sm font-medium text-sky-700 mb-2">
                    Upload an Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="fileInput"
                  />
                  <label
                    htmlFor="fileInput"
                    className="px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg shadow hover:shadow-lg cursor-pointer"
                  >
                    Browse File
                  </label>
                  {previewImage && (
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="mt-4 rounded-xl shadow-md max-h-48 mx-auto object-cover"
                    />
                  )}
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-gray-200 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-sky-500 text-white rounded-lg"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
