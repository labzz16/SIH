import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("citizen");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // later: save fullName + role to Firestore
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 via-sky-300 to-sky-500">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">
          Create Account 🌐
        </h1>

        {error && (
          <p className="text-red-200 text-sm text-center mb-4">{error}</p>
        )}

        <form className="space-y-5" onSubmit={handleSignup}>
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/60 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            required
          />
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/60 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            required
          />
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/60 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            required
          />

          {/* Role Selector */}
          <motion.select
            whileFocus={{ scale: 1.02 }}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/60 text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="citizen">Citizen 👤</option>
            <option value="official">Official 🏛️</option>
            <option value="volunteer">Volunteer 🤝</option>
          </motion.select>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full px-4 py-3 bg-sky-600 text-white font-semibold rounded-xl shadow-lg hover:bg-sky-700 transition"
          >
            Sign Up
          </motion.button>
        </form>

        <p className="mt-6 text-center text-white/90">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-yellow-200 hover:text-yellow-300"
          >
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
