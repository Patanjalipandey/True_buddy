// src/components/RaidList.jsx
import React from "react";
import { motion } from "framer-motion";

const raidVideos = [
  { id: "VIDEO_ID_1", title: "Raid in Delhi Agro Market" },
  { id: "VIDEO_ID_2", title: "Pesticide Seizure Operation in UP" },
  { id: "VIDEO_ID_3", title: "Awareness Drive Against Fake Seeds" },
  { id: "VIDEO_ID_4", title: "Collaborative Raid with Agriculture Dept" },
];

const RaidList = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
          All Raid Operations
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {raidVideos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl overflow-hidden shadow-lg bg-gray-50 hover:shadow-2xl transition duration-300"
            >
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-700">
                  {video.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RaidList;
