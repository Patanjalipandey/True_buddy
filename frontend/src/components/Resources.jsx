import React from "react";
import { motion } from "framer-motion";
import {
  BookOpenIcon,
  FilmIcon,
  ClipboardDocumentListIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/solid";

const resources = [
  {
    title: "Farmer’s Pocket Guide",
    type: "PDF",
    desc: "Learn how to identify fake pesticides and seeds with our printable checklist.",
    icon: <BookOpenIcon className="w-8 h-8 text-green-500" />,
    link: "#",
  },
  {
    title: "Dealer Checklist for Authenticity",
    type: "PDF",
    desc: "Quick checklist for dealers to ensure they sell only genuine agro-inputs.",
    icon: <ClipboardDocumentListIcon className="w-8 h-8 text-yellow-500" />,
    link: "#",
  },
  {
    title: "Training Videos (Regional Languages)",
    type: "Video",
    desc: "Watch short tutorials on product verification and reporting procedures.",
    icon: <FilmIcon className="w-8 h-8 text-red-500" />,
    link: "#",
  },
  {
    title: "Complaint Filing Template",
    type: "DOC / PDF",
    desc: "Ready-to-use complaint form to report fake pesticide dealers.",
    icon: <ClipboardDocumentListIcon className="w-8 h-8 text-blue-500" />,
    link: "#",
  },
];

const Resources = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-emerald-50 to-lime-100 overflow-hidden mb-2">
      {/* Background circles */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold mb-10 text-gray-800"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Resources & Tools
        </motion.h2>

        <p className="text-gray-600 mb-16 text-lg max-w-2xl mx-auto">
          Explore our farmer guides, training videos, and templates designed to
          make awareness and action easy.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {resources.map((res, index) => (
            <motion.div
              key={index}
              className="group relative bg-white shadow-lg rounded-2xl overflow-hidden p-6 flex flex-col items-center text-center border border-transparent hover:border-green-300 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ rotateY: 8, scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="mb-4">{res.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                {res.title}
              </h3>
              <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full mb-3">
                {res.type}
              </span>
              <p className="text-gray-600 text-sm mb-6">{res.desc}</p>

              <motion.a
                href={res.link}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                Download
              </motion.a>

              {/* hover overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-green-100/10 to-green-200/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;
