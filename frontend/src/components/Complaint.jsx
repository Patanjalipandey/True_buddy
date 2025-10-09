import React from "react";
import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";
import complaintImage from "../assets/complaint.png"; // use any Unsplash agriculture image

const Complaint = () => {
  return (
    <section className="relative w-full bg-gradient-to-b from-green-50 via-white to-green-100 py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Side Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src={complaintImage}
            alt="Report Complaint"
            className="rounded-2xl shadow-2xl w-full h-[420px] object-cover"
          />
          <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-md rounded-full p-3 shadow-md">
            <FaExclamationTriangle className="text-yellow-600 text-3xl" />
          </div>
        </motion.div>

        {/* Right Side Form */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-green-100"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-2">
            Report a Fake Product
          </h2>
          <p className="text-gray-700 mb-6">
            Help us protect farmers from fake pesticides and fertilizers.  
            Your report will be handled with confidentiality.
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-800 mb-2 font-semibold">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-gray-800 mb-2 font-semibold">
                Product Name / Company
              </label>
              <input
                type="text"
                placeholder="Enter product or company name"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-gray-800 mb-2 font-semibold">
                Description
              </label>
              <textarea
                rows="4"
                placeholder="Describe the issue or suspicious activity..."
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-green-400/30 transition-all duration-300"
            >
              Submit Complaint
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Complaint;
