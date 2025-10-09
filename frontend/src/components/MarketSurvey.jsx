import React from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const surveySteps = [
  {
    step: "Planning",
    desc: "Define geographic area, sample size, and objectives for survey (e.g., 50 shops in District X)."
  },
  {
    step: "Desk Research",
    desc: "Build a list of shops from local registries, mandi lists, and farmer inputs."
  },
  {
    step: "Field Visit",
    desc: "Trained survey team visits each shop, collects photos, packaging, GPS coordinates, receipts, and samples."
  },
  {
    step: "Preliminary Screening",
    desc: "On-site checks for labels, batch numbers, holograms/QR codes, suspicious pricing or unbranded stock."
  },
  {
    step: "Chain Tracing",
    desc: "Identify suppliers or importers listed on suspect products."
  },
  {
    step: "Data Entry & Analysis",
    desc: "Enter survey data into a central database, flag high-risk dealers."
  },
  {
    step: "Reporting & Referral",
    desc: "Submit evidence to Agriculture Department with request for inspection/test, share findings with farmer groups."
  }
];

const MarketSurvey = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Market Survey Process</h2>
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-5 top-0 w-1 h-full bg-green-300"></div>

          <div className="space-y-10">
            {surveySteps.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-10 h-10 bg-green-700 text-white rounded-full flex items-center justify-center z-10">
                  <CheckCircleIcon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="ml-8 bg-white p-6 rounded-xl shadow hover:shadow-xl transition w-full">
                  <h3 className="font-bold text-lg mb-2">{item.step}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketSurvey;
