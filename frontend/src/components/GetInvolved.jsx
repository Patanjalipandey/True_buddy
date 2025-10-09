import React from "react";
import { motion } from "framer-motion";
import { HeartIcon, UsersIcon, ExclamationCircleIcon } from "@heroicons/react/24/solid";

const activities = [
  {
    title: "Volunteer",
    description: "Help run trainings, conduct surveys, translate materials, or support digital reporting.",
    icon: <UsersIcon className="w-12 h-12 text-white" />,
    link: "#",
    gradient: "from-green-400 to-green-600",
  },
  {
    title: "Donate",
    description: "Support our initiatives financially to fund training kits, survey teams, and lab tests.",
    icon: <HeartIcon className="w-12 h-12 text-white" />,
    link: "#",
    gradient: "from-yellow-400 to-yellow-600",
  },
  {
    title: "Report",
    description: "Quickly report fake pesticides or suspicious dealers via form or WhatsApp.",
    icon: <ExclamationCircleIcon className="w-12 h-12 text-white" />,
    link: "#",
    gradient: "from-red-400 to-red-600",
  },
];

const GetInvolved = () => {
  return (
    <section className="py-24 bg-gray-50 mb-2">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Get Involved</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.a
              key={index}
              href={activity.link}
              className={`relative rounded-3xl p-8 flex flex-col items-center justify-center shadow-xl cursor-pointer bg-gradient-to-br ${activity.gradient} text-white hover:scale-105`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
            >
              <div className="mb-6 bg-white/20 p-4 rounded-full">{activity.icon}</div>
              <h3 className="text-xl font-bold mb-2">{activity.title}</h3>
              <p className="text-sm">{activity.description}</p>
              <motion.div
                className="absolute -bottom-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-lg text-gray-800 shadow-lg"
                whileHover={{ y: -10, rotate: 10 }}
              >
                →
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
  