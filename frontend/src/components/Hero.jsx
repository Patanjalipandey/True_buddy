import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen bg-[url('https://d12aarmt01l54a.cloudfront.net/cms/images/Media-20240405105814/1200-630.png')] bg-cover bg-center flex items-center mb-2">
      <div className="container mx-auto px-6 md:px-12 text-white">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-4 z-10"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Empowering Farmers. Stopping Fake Pesticides & Seeds.
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          AgroVantage Initiative trains farmers to spot counterfeit agro-inputs, runs market surveys, partners with the Agriculture Department, and supports enforcement.
        </motion.p>
        <motion.div className="space-x-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <button className="bg-green-700 px-6 py-3 rounded hover:bg-green-600 transition">Report Fake</button>
          <button className="bg-white text-green-700 px-6 py-3 rounded hover:bg-gray-200 transition">Join Training</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
