import React from "react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 pt-16 pb-10 overflow-hidden">
      {/* Decorative Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-green-700"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        {/* Column 1: Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">AgriVantage</h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            Empowering farmers to identify and eliminate fake pesticides and
            seeds. Together, we’re cultivating a safer and more sustainable
            agricultural future. 🌾
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-green-500 transition"
            >
              <FaFacebookF className="w-5 h-5 text-white" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-green-500 transition"
            >
              <FaTwitter className="w-5 h-5 text-white" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-green-500 transition"
            >
              <FaInstagram className="w-5 h-5 text-white" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-green-500 transition"
            >
              <FaLinkedinIn className="w-5 h-5 text-white" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-green-500 transition"
            >
              <FaWhatsapp className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href="#about"
                className="hover:text-green-400 transition duration-200"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#training"
                className="hover:text-green-400 transition duration-200"
              >
                Training
              </a>
            </li>
            <li>
              <a
                href="#market"
                className="hover:text-green-400 transition duration-200"
              >
                Market Surveys
              </a>
            </li>
            <li>
              <a
                href="#impact"
                className="hover:text-green-400 transition duration-200"
              >
                Impact & Reports
              </a>
            </li>
            <li>
              <a
                href="#partners"
                className="hover:text-green-400 transition duration-200"
              >
                Partners
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-green-400 transition duration-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Us
          </h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <MapPinIcon className="w-6 h-6 text-green-400" />
              <span>
                RZ T-24, West Sagarpur, <br />
                New Delhi — 110046
              </span>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="w-6 h-6 text-green-400" />
              <a
                href="tel:+919876543210"
                className="hover:text-green-400 transition"
              >
                +91-9876543210
              </a>
            </li>
            <li className="flex items-center gap-3">
              <EnvelopeIcon className="w-6 h-6 text-green-400" />
              <a
                href="mailto:contact@agrivantage.in"
                className="hover:text-green-400 transition"
              >
                contact@agrivantage.in
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-sm">
        <p>
          © {new Date().getFullYear()} AgriVantage Initiative. All rights
          reserved.
        </p>
        <p className="mt-1">
          <a href="#" className="hover:text-green-400">
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="#" className="hover:text-green-400">
            Terms of Use
          </a>
        </p>
      </div>

      {/* Background blur elements for modern aesthetic */}
      <div className="absolute bottom-0 left-10 w-32 h-32 bg-green-500 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute top-10 right-10 w-40 h-40 bg-emerald-500 opacity-20 blur-3xl rounded-full"></div>
    </footer>
  );
};

export default Footer;
