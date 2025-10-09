import React from "react";
import { LightBulbIcon, MegaphoneIcon, ClipboardDocumentCheckIcon, UsersIcon, MapIcon, CheckBadgeIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

const campaigns = [
  {
    title: "Pre-campaign Mapping",
    desc: "Identify key markets, high-traffic mandis, and dealer clusters.",
    icon: MapIcon,
    color: "from-green-400 to-green-600"
  },
  {
    title: "Message Design",
    desc: "Short messages in local language: legal penalties, health risks, how to verify authenticity.",
    icon: LightBulbIcon,
    color: "from-yellow-400 to-yellow-600"
  },
  {
    title: "Materials & Posters",
    desc: "Distribute banners, posters, leaflets, and QR code instructions to dealers.",
    icon: ClipboardDocumentCheckIcon,
    color: "from-blue-400 to-blue-600"
  },
  {
    title: "Stakeholder Meetings",
    desc: "Meet dealer associations, mandi leaders, and input companies for buy-in.",
    icon: UsersIcon,
    color: "from-purple-400 to-purple-600"
  },
  {
    title: "Market Activation",
    desc: "Run stalls, roadshows, and mini-training sessions at markets.",
    icon: MegaphoneIcon,
    color: "from-pink-400 to-pink-600"
  },
  {
    title: "Commitment & Pledge",
    desc: "Invite dealers to sign a public pledge; display a 'Verified Seller' sticker.",
    icon: CheckBadgeIcon,
    color: "from-indigo-400 to-indigo-600"
  }
];

const Campaign = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Awareness Campaigns</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                className={`rounded-xl p-6 shadow-lg hover:shadow-2xl transition bg-gradient-to-br ${item.color} text-white`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center mb-4">
                  <Icon className="w-10 h-10 mr-3" />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
                <p className="text-white/90">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Campaign;
