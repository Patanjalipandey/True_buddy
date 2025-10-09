// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RaidList from "./components/raid/RaidList";
import Homepage from "./components/home/Homepage";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        {/* ✅ Navbar always visible */}
        <Navbar />

        {/* ✅ Page content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Homepage/>} />
            <Route path="/raid-list" element={<RaidList />} />
          </Routes>
        </main>

        {/* ✅ Footer always visible */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
