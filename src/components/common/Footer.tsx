import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl">🛒</span>
              <h3 className="text-xl font-bold">ShopEase</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Your trusted online marketplace for quality products at great
              prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">
                📘
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                🐦
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                📷
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                💼
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-300 hover:text-white">
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-300 hover:text-white">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products?category=electronics"
                  className="text-gray-300 hover:text-white"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=fashion"
                  className="text-gray-300 hover:text-white"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=home"
                  className="text-gray-300 hover:text-white"
                >
                  Home & Garden
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=sports"
                  className="text-gray-300 hover:text-white"
                >
                  Sports
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=beauty"
                  className="text-gray-300 hover:text-white"
                >
                  Beauty
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span>📞</span>
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>📧</span>
                <span className="text-gray-300">info@shopeasy.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🕒</span>
                <span className="text-gray-300">Mon-Fri: 9AM-6PM</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-4">
              <h4 className="font-semibold mb-2">Newsletter</h4>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-gray-800 rounded-l text-sm"
                />
                <button
                  type="submit"
                  className="bg-blue-600 px-4 py-2 rounded-r hover:bg-blue-700"
                >
                  ✉️
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Payment methods */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="flex items-center space-x-4 mb-2 md:mb-0">
              <span className="text-gray-300">We Accept:</span>
              <div className="flex space-x-2">
                <span className="bg-white text-gray-800 px-2 py-1 rounded text-xs">
                  VISA
                </span>
                <span className="bg-white text-gray-800 px-2 py-1 rounded text-xs">
                  MC
                </span>
                <span className="bg-white text-gray-800 px-2 py-1 rounded text-xs">
                  PAYPAL
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">🔒 SSL Secured</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-900 border-t border-gray-700">
        <div className="container mx-auto px-4 py-4 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-gray-400 mb-2 md:mb-0">
              &copy; {new Date().getFullYear()} ShopEase E-Commerce Application.
              All rights reserved.
            </p>
            <div className="flex space-x-4">
              <Link to="/privacy" className="text-gray-400 hover:text-white">
                Privacy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
