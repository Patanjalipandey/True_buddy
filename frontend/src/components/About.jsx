import React from "react";

const About = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
      <p className="mb-4 text-gray-700">
        AgroVantage Initiative is a non-profit working with farmers, local authorities and supply-chain partners to detect, report and remove fake pesticides and seeds from markets.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-8 mt-8">
        <div className="bg-white p-6 rounded shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Vision</h3>
          <p>A farming ecosystem free from counterfeit agro-inputs.</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Mission</h3>
          <p>Empower farmers and markets with knowledge and tools to identify, report and stop fake pesticides and seeds.</p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
