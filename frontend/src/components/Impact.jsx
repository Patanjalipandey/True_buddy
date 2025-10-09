import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Farmers Trained", value: 2300, color: "#22c55e" },
  { label: "Market Checks", value: 150, color: "#facc15" },
  { label: "Enforcement Actions", value: 28, color: "#ef4444" },
  { label: "Villages Declared Fake-Free", value: 12, color: "#3b82f6" },
];

const Impact = () => {
  const [counters, setCounters] = useState(stats.map(() => 0));

  useEffect(() => {
    stats.forEach((stat, index) => {
      let start = 0;
      const end = stat.value;
      const duration = 2000; // animation duration
      const stepTime = Math.abs(Math.floor(duration / end));
      const timer = setInterval(() => {
        start += 1;
        setCounters((prev) => {
          const newCounters = [...prev];
          newCounters[index] = start;
          return newCounters;
        });
        if (start >= end) clearInterval(timer);
      }, stepTime);
    });
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-green-50 to-green-100 mb-2">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Our Impact</h2>
        <div className="grid md:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col items-center justify-center p-6 bg-white rounded-3xl shadow-xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Circular ring */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="70"
                    stroke="#e5e7eb"
                    strokeWidth="6"
                    fill="none"
                  />
                  <motion.circle
                    cx="72"
                    cy="72"
                    r="70"
                    stroke={stat.color}
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 70}
                    strokeDashoffset={2 * Math.PI * 70}
                    animate={{ strokeDashoffset: 2 * Math.PI * 70 * (1 - counters[index] / stat.value) }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                </svg>
                <span className="absolute text-2xl font-bold">{counters[index]}</span>
              </div>

              <p className="mt-6 text-gray-700 font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
