// src/data/reports.js
const reports = [
  {
    id: 1,
    title: "🌊 Flooding",
    location: "Marina Beach",
    time: "2025-09-14T10:30:00Z",
    status: "Verified",
    description: "Heavy flooding near Marina Beach. Evacuation is underway to safer zones.",
    img: "/images/flooding.jpg",
    lat: 13.0500, // ✅ Example latitude (Chennai Marina Beach)
    lng: 80.2824, // ✅ Example longitude
  },
  {
    id: 2,
    title: "🌴 Coastal Erosion",
    location: "Fishing Harbor",
    time: "2025-09-13T15:00:00Z",
    status: "Unverified",
    description: "Sand erosion is threatening nearby infrastructure at the fishing harbor.",
    img: "/images/erosion.jpg",
    lat: 13.1000, // ✅ Example latitude
    lng: 80.3000, // ✅ Example longitude
  },
  {
    id: 3,
    title: "📢 Tsunami Alert",
    location: "Eastern Coast",
    time: "2025-09-12T08:15:00Z",
    status: "Verified",
    description: "Tsunami warning issued along the eastern coast. Residents are advised to evacuate immediately.",
    img: "/images/tsunami.jpg",
    lat: 13.2000, // ✅ Example latitude
    lng: 80.3200, // ✅ Example longitude
  },
];

export default reports;
