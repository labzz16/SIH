import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Community() {
  const initialPosts = [
  {
    id: 1,
    author: "CoastalWatch Official",
    content:
      "Welcome to the community! Share your local observations, preparedness tips, or hazard updates.",
    timestamp: "2h ago",
    topic: "📢 Tsunami Awareness",
  },
  {
    id: 2,
    author: "Ravi (Citizen)",
    content:
      "High waves reported near Marina Beach today. Please stay safe and avoid the shoreline!",
    timestamp: "30m ago",
    topic: "🌊 High Wave Alerts",
  },
  {
    id: 3,
    author: "Anita (Volunteer)",
    content:
      "Our volunteer team is distributing safety pamphlets across coastal villages.",
    timestamp: "1h ago",
    topic: "🛟 Volunteer Efforts",
  },
  {
    id: 4,
    author: "Arun (Citizen)",
    content:
      "Local fishermen warned about unusual tide patterns today.",
    timestamp: "45m ago",
    topic: "📍 Local Reports",
  },
  {
    id: 5,
    author: "Dr. Meera (Researcher)",
    content:
      "Satellite data shows unusual sea surface temperature rise. Monitoring closely for storm developments.",
    timestamp: "3h ago",
    topic: "🚨 Emergency Guidelines",
  },
  {
    id: 6,
    author: "Suresh (Volunteer)",
    content:
      "Distributed 200 food packets in flood-affected coastal villages. More support needed!",
    timestamp: "1h ago",
    topic: "🛟 Volunteer Efforts",
  },
  {
    id: 7,
    author: "Priya (Citizen)",
    content:
      "Noticed unusual fish movement near shore this morning. Could this indicate changing tides?",
    timestamp: "20m ago",
    topic: "📍 Local Reports",
  },
  {
    id: 8,
    author: "NDRF Team",
    content:
      "Conducting a coastal safety drill tomorrow morning. Citizens are requested to cooperate.",
    timestamp: "5h ago",
    topic: "🏖️ Coastal Safety Tips",
  },
  {
    id: 9,
    author: "NGO OceanCare",
    content:
      "Launching a beach cleanup campaign this Sunday. Volunteers are welcome to join.",
    timestamp: "2d ago",
    topic: "🛟 Volunteer Efforts",
  },
  {
    id: 10,
    author: "Karthik (Citizen)",
    content:
      "Seawater entered low-lying houses during last night’s tide surge. Need urgent attention!",
    timestamp: "6h ago",
    topic: "🌊 High Wave Alerts",
  },
  {
    id: 11,
    author: "Latha (Citizen)",
    content:
      "The seawall near our area is showing cracks after yesterday’s waves. Authorities please check!",
    timestamp: "4h ago",
    topic: "📍 Local Reports",
  },
  {
    id: 12,
    author: "Rescue Team",
    content:
      "Emergency shelters are being set up for displaced coastal families.",
    timestamp: "1d ago",
    topic: "🚨 Emergency Guidelines",
  },
  {
    id: 13,
    author: "Shalini (Volunteer)",
    content:
      "Conducted a workshop on coastal safety for school children today.",
    timestamp: "8h ago",
    topic: "🏖️ Coastal Safety Tips",
  },
  {
    id: 14,
    author: "Coast Guard",
    content:
      "We are monitoring a suspected swell surge approaching the east coast.",
    timestamp: "2h ago",
    topic: "🌊 High Wave Alerts",
  },
  {
    id: 15,
    author: "Harish (Citizen)",
    content:
      "Spotted unusual erosion on the beachside road. It is worsening quickly.",
    timestamp: "3h ago",
    topic: "📍 Local Reports",
  }
];

  const topicsList = [
    "🌊 High Wave Alerts",
    "🏖️ Coastal Safety Tips",
    "📢 Tsunami Awareness",
    "🛟 Volunteer Efforts",
    "📍 Local Reports",
    "🚨 Emergency Guidelines",
  ];

  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(topicsList[0]);
  const [filter, setFilter] = useState(null);

  const handlePost = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    const newEntry = {
      id: posts.length + 1,
      author: "You",
      content: newPost,
      timestamp: "Just now",
      topic: selectedTopic,
    };
    setPosts([newEntry, ...posts]);
    setNewPost("");
    setSelectedTopic(topicsList[0]);
  };

  const filteredPosts = filter
    ? posts.filter((p) => p.topic === filter)
    : posts;

  const topicCounts = topicsList.map((t) => ({
    topic: t,
    count: posts.filter((p) => p.topic === t).length,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-sky-100 to-blue-100 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Community Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Post Box */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white shadow-lg rounded-2xl p-6 border border-sky-100"
          >
            <h2 className="text-xl font-semibold text-sky-700 mb-4">
              Start a Discussion
            </h2>
            <form onSubmit={handlePost} className="space-y-3">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your thoughts, updates, or questions..."
                className="w-full p-3 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-400 outline-none resize-none"
                rows="3"
              />
              <div className="flex items-center gap-3">
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="p-2 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
                >
                  {topicsList.map((topic, i) => (
                    <option key={i} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="px-5 py-2 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition"
                >
                  Post
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Filter Info */}
          {filter && (
            <div className="flex justify-between items-center bg-sky-100 px-4 py-2 rounded-lg shadow">
              <span className="text-sky-700 font-medium">
                Showing posts for: {filter}
              </span>
              <button
                onClick={() => setFilter(null)}
                className="text-sm px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Posts Feed */}
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white shadow-md rounded-xl p-5 border border-sky-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sky-700">
                    {post.author}
                  </span>
                  <span className="text-sm text-gray-500">
                    {post.timestamp}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">{post.content}</p>
                <span className="text-xs px-2 py-1 bg-sky-100 text-sky-700 rounded-full">
                  {post.topic}
                </span>
              </motion.div>
            ))
          ) : (
            <p className="text-gray-600">No posts found for {filter}.</p>
          )}
        </div>

        {/* Sidebar - Trending Topics */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white shadow-lg rounded-2xl p-6 border border-sky-100"
          >
            <h3 className="text-lg font-semibold text-sky-700 mb-4">
              Trending Topics 📌
            </h3>
            <div className="flex flex-wrap gap-3">
              {topicCounts.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(item.topic)}
                  className="px-4 py-2 bg-sky-100 text-sky-700 rounded-full text-sm font-medium cursor-pointer shadow hover:bg-sky-200 transition flex items-center gap-2"
                >
                  <span>{item.topic}</span>
                  <span className="text-xs bg-sky-600 text-white px-2 py-0.5 rounded-full">
                    {item.count}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
