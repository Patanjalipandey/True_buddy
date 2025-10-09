// src/components/Raid.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Raid = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        {/* Video */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-2/3"
        >
          <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              className="w-full md:w-[90%] lg:w-[80%] h-[150px] md:h-[550px] rounded-2xl shadow-2xl mx-auto block"
              src="https://www.youtube.com/embed/3wCnVvdrqy8"
              title="Recent Raid Video"
              allowFullScreen
              
            ></iframe>
          </div>
        </motion.div>

        {/* Text + Button */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/3 text-center md:text-left"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Recent Raid Action
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Watch our latest field raid to stop the sale of fake pesticides. 
            Stay informed about our mission to protect farmers and ensure genuine agro-products.
          </p>
          <button
            onClick={() => navigate("/raid-list")}
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition duration-300"
          >
            Show More Videos
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Raid;
