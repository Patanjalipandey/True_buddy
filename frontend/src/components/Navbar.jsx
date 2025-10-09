import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed w-full z-50 top-0 transition-all ${
        scrolled ? "bg-green-700 shadow-lg" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-white font-bold text-xl">AgriVantage</h1>
        <div className="space-x-4">
          <button className="bg-white text-green-700 px-4 py-2 rounded hover:scale-105 transition">Report Fake</button>
          <button className="bg-white text-green-700 px-4 py-2 rounded hover:scale-105 transition">Join Training</button>
          <button className="bg-white text-green-700 px-4 py-2 rounded hover:scale-105 transition">Partner</button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
