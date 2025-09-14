import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import ReportsSection from "../components/ReportsSection";
import ActionSection from "../components/ActionSection";

export default function Dashboard() {
  return (
    <div>
      <Hero />
      <Features />
      <ReportsSection />
      <ActionSection />
    </div>
  );
}
