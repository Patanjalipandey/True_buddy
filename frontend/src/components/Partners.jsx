import React from "react";
import { motion } from "framer-motion";

const partners = [
  {
    name: "GreenGrow Fertilizers",
    logo: "https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?auto=format&fit=crop&w=200&q=80",
    desc: "Leaders in organic fertilizer innovation.",
  },
  {
    name: "AgroTech Research Lab",
    logo: "https://images.unsplash.com/photo-1591696331113-ef22f6a0b9da?auto=format&fit=crop&w=200&q=80",
    desc: "Empowering sustainable farming with AI-driven solutions.",
  },
  {
    name: "Farmers United Co-op",
    logo: "https://images.unsplash.com/photo-1590080875833-7b1e308d0022?auto=format&fit=crop&w=200&q=80",
    desc: "Building strong communities for future farming.",
  },
  {
    name: "EcoSpray AgroChem",
    logo: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=200&q=80",
    desc: "Providing eco-friendly pest control alternatives.",
  },
];

const Partners = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1562158070-622a5f053ef6?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-emerald-800 mb-4"
        >
          Our Trusted Partners
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-700 mb-12 max-w-2xl mx-auto"
        >
          We collaborate with top agricultural innovators, cooperatives, and eco-initiatives to bring the best of modern
          farming to every field.
        </motion.p>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/90 rounded-2xl shadow-lg backdrop-blur-sm border border-green-200 p-6 flex flex-col items-center transition-all duration-300 hover:shadow-2xl"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-28 h-28 object-cover rounded-full mb-4 border-4 border-green-400 shadow-md"
              />
              <h3 className="text-lg font-semibold text-green-800">{partner.name}</h3>
              <p className="text-gray-600 text-sm mt-2">{partner.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
