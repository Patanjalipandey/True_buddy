import React from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon, MagnifyingGlassIcon, MegaphoneIcon, BuildingLibraryIcon } from "@heroicons/react/24/solid";

const programs = [
  {
    title: "Farmers' Training",
    description:
      "Practical, hands-on workshops teaching farmers to spot counterfeit pesticides, verify authenticity, and safely handle chemicals.",
    icon: <CheckCircleIcon className="w-10 h-10 text-white" />,
    color: "bg-green-500",
  },
  {
    title: "Market Surveys",
    description:
      "Systematic surveys to map dealers, detect suspicious stock, collect evidence, and report to authorities.",
    icon: <MagnifyingGlassIcon className="w-10 h-10 text-white" />,
    color: "bg-yellow-500",
  },
  {
    title: "Campaigns & Awareness",
    description:
      "Market outreach campaigns educating dealers on risks of fake products and promoting safe supply chains.",
    icon: <MegaphoneIcon className="w-10 h-10 text-white" />,
    color: "bg-red-500",
  },
  {
    title: "Collaboration with Authorities",
    description:
      "Partnering with Agriculture Department for complaint filing, enforcement, and official monitoring.",
    icon: <BuildingLibraryIcon className="w-10 h-10 text-white" />,
    color: "bg-blue-500",
  },
];

const Programs = () => {
  return (
    <section className="py-24 bg-gray-50 mb-2">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 text-center">Our Programs & Activities</h2>

        <div className="relative">
          {/* Vertical center line */}
          <div className="absolute left-1/2 top-0 w-1 h-full bg-gray-300 -translate-x-1/2"></div>

          {/* Program items */}
          <div className="space-y-16">
            {programs.map((program, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  className={`flex flex-col md:flex-row items-center md:justify-${isLeft ? "start" : "end"}`}
                  initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <div className={`flex items-center md:justify-${isLeft ? "start" : "end"} w-full`}>
                    {isLeft && (
                      <div className="hidden md:flex md:w-1/2"></div>
                    )}

                    {/* Program card */}
                    <motion.div
                      className={`bg-white shadow-xl rounded-xl p-8 relative md:w-1/2 flex items-start gap-4 cursor-pointer hover:scale-105 transition-transform`}
                    >
                      <div className={`p-4 rounded-full ${program.color} flex items-center justify-center`}>
                        {program.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                        <p className="text-gray-700">{program.description}</p>
                      </div>

                      {/* Connector dot */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 w-4 h-4 bg-gray-300 rounded-full md:hidden"></div>
                    </motion.div>

                    {!isLeft && <div className="hidden md:flex md:w-1/2"></div>}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
