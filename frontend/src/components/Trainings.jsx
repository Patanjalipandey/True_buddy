import React from "react";
import { motion } from "framer-motion";
import { BookOpenIcon, LightBulbIcon, BeakerIcon, ClipboardDocumentListIcon } from "@heroicons/react/24/solid";

const modules = [
  {
    title: "Intro to Agro-Inputs & Risks",
    duration: "45 mins",
    icon: BookOpenIcon,
    description:
      "Understand the dangers of counterfeit agro-products, their impact on crops, health, and farmer income. Learn why verification is essential.",
    color: "from-green-400 to-green-600",
  },
  {
    title: "Packaging & Labelling Clues",
    duration: "60 mins",
    icon: ClipboardDocumentListIcon,
    description:
      "Hands-on session teaching how to read labels, identify manufacturer marks, and spot fake barcodes, holograms, and MRP mismatches.",
    color: "from-amber-400 to-amber-600",
  },
  {
    title: "Digital Verification & Reporting",
    duration: "30 mins",
    icon: LightBulbIcon,
    description:
      "Live demonstration of how to scan QR codes, verify through SMS portals, and report suspected products digitally.",
    color: "from-blue-400 to-blue-600",
  },
  {
    title: "Safe Handling & Community Action",
    duration: "30 mins",
    icon: BeakerIcon,
    description:
      "Learn safe chemical handling, proper disposal methods, and how to organize local ‘Fake-Free’ Village Watch groups.",
    color: "from-red-400 to-red-600",
  },
];

const Training = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100">
      {/* Floating icons background */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
      >
        <div className="absolute top-20 left-10 text-green-200 text-6xl">🌾</div>
        <div className="absolute bottom-20 right-12 text-yellow-200 text-6xl">🌱</div>
        <div className="absolute top-1/3 right-1/4 text-green-300 text-7xl">☀️</div>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Farmer Training to Identify Fake Pesticides
        </motion.h2>

        <div className="relative border-l-4 border-green-400 ml-4 md:ml-10 space-y-12">
          {modules.map((step, index) => (
            <motion.div
              key={index}
              className="relative pl-10"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
            >
              {/* Timeline connector dot */}
              <div className="absolute -left-6 top-2 w-10 h-10 rounded-full flex items-center justify-center shadow-md bg-gradient-to-br text-white font-bold text-lg"
                style={{
                  backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
                  ["--tw-gradient-from"]: step.color.split(" ")[0],
                  ["--tw-gradient-to"]: step.color.split(" ")[1],
                }}
              >
                {index + 1}
              </div>

              {/* Card */}
              <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${step.color} text-white`}
                  >
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.duration}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg text-gray-700 mb-4">
            Ready to join our next farmer training workshop?
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition duration-300">
            Join Training Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Training;
