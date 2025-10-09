import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Flagging",
    desc: "High-risk vendors from survey are flagged and evidence is referred to authorities."
  },
  {
    title: "Joint Inspection",
    desc: "Agriculture Department inspects premises; AgroVantage may be present to show evidence."
  },
  {
    title: "Seizure & Sampling",
    desc: "Suspect stock is sealed and sent for lab analysis following chain-of-custody procedures."
  },
  {
    title: "Lab Report & Legal Action",
    desc: "Non-conforming samples lead to regulatory penalties or prosecutions."
  },
  {
    title: "Public Disclosure & Deterrence",
    desc: "Where permitted, enforcement actions are publicized to deter others."
  },
  {
    title: "Rehabilitation & Compliance",
    desc: "Work with compliant dealers on supply chain improvements and training."
  }
];

const Enforcement = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-100 to-gray-200 mb-2">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16">Enforcement Workflow</h2>

        <div className="relative flex flex-col lg:flex-row items-center lg:justify-between space-y-12 lg:space-y-0 lg:space-x-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Number Circle */}
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-600 text-white font-bold text-xl mb-4 z-10">
                {index + 1}
              </div>

              {/* Step Box */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition max-w-xs">
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-16 h-1 bg-green-400 z-0"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Enforcement;
