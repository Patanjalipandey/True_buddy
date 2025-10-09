import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How do I know if a pesticide is fake?",
    answer:
      "Check the label carefully for holograms, QR codes, batch numbers, and manufacturer details. Compare price to MRP and verify through the brand’s helpline or AgroVantage’s verification guide.",
  },
  {
    question: "Will my identity be revealed if I report?",
    answer:
      "No. You can report anonymously through our form or WhatsApp. AgroVantage follows a strict confidentiality and whistleblower protection policy.",
  },
  {
    question: "What happens after I report a fake product?",
    answer:
      "Our team verifies your report, compiles an evidence pack, and refers it to the Agriculture Department for inspection and lab testing. We update the community on outcomes once action is taken.",
  },
  {
    question: "Can I volunteer in your field programs?",
    answer:
      "Yes! You can help conduct surveys, assist in farmer trainings, or support digital data collection. Sign up through the ‘Get Involved’ page.",
  },
  {
    question: "How do I partner with AgroVantage?",
    answer:
      "We work with CSR partners, agro-input companies, and testing labs. Use the ‘Become a Partner’ form or email us directly for collaboration opportunities.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="w-full bg-gradient-to-br from-green-50 to-green-100 py-20 relative overflow-hidden mb-2">
      {/* Floating icons */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.span
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.1, y: [50, -50, 50] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute text-[8rem] font-bold text-green-300 left-10 top-20"
        >
          ?
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 0.1, y: [-40, 40, -40] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          className="absolute text-[7rem] font-bold text-green-400 right-10 bottom-20"
        >
          ?
        </motion.span>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        {/* Left side: intro */}
        <motion.div
          className="md:w-1/3 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-green-700 mb-6 leading-tight">
            Frequently <br /> Asked Questions
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Everything you need to know about how AgroVantage protects farmers and helps identify fake agro-products.
          </p>
          <motion.a
            href="#contact"
            className="inline-block px-6 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition"
            whileHover={{ scale: 1.05 }}
          >
            Still have questions?
          </motion.a>
        </motion.div>

        {/* Right side: FAQ items */}
        <div className="md:w-2/3 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-gray-800 hover:text-green-700 focus:outline-none"
                >
                  {faq.question}
                  {isOpen ? (
                    <ChevronUp className="text-green-700" />
                  ) : (
                    <ChevronDown className="text-gray-600" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="px-6 pb-4 text-gray-700"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
