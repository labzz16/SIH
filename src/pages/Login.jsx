import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-200 via-sky-300 to-blue-400">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">
          Welcome Back 🌊
        </h1>
        <form className="space-y-5">
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white/60 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/60 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full px-4 py-3 bg-sky-600 text-white font-semibold rounded-xl shadow-lg hover:bg-sky-700 transition"
          >
            Sign In
          </motion.button>
        </form>
        <p className="mt-6 text-center text-white/90">
          Don’t have an account?{" "}
          <Link to="/signup" className="font-semibold text-yellow-200 hover:text-yellow-300">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
