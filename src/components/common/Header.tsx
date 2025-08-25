import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faUser,
  faHeart,
  faBars,
  faBoxes,
  faHome,
  faMobileAlt,
  faTshirt,
  faCog,
  faFire,
} from "@fortawesome/free-solid-svg-icons";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchTerm = formData.get("search") as string;
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <header className="bg-white text-gray-800 shadow-md sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gray-800 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>📞 Support: +1 (555) 123-4567</span>
            <span>📧 info@ecommerce.com</span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/track-order"
              className="hover:text-gray-300 transition duration-300"
            >
              Track Order
            </Link>
            <Link
              to="/help"
              className="hover:text-gray-300 transition duration-300"
            >
              Help
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2"
            aria-label="ShopEase Home"
          >
            <div className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-3 rounded-xl shadow-lg transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
                <FontAwesomeIcon
                  icon={faShoppingCart}
                  className="text-2xl"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ShopEase
                </h1>
                <span className="text-xs text-gray-500 font-medium tracking-wider uppercase">
                  Your Shopping Destination
                </span>
              </div>
            </div>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="w-full relative group">
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  placeholder="Search for products, brands, categories..."
                  className="w-full pl-12 pr-4 py-3 text-gray-700 bg-gray-50 border-2 border-gray-200 rounded-full focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 placeholder-gray-400 text-sm shadow-sm hover:shadow-md"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-2 rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-100 group"
                >
                  <svg
                    className="w-4 h-4 group-hover:scale-110 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-6">
            {/* User Account */}
            <Link
              to="/account"
              className="group flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative p-2 rounded-full bg-gray-100 group-hover:bg-blue-50 transition-all duration-300">
                <FontAwesomeIcon
                  icon={faUser}
                  className="text-lg group-hover:text-blue-600 transition-colors duration-300"
                />
              </div>
              <span className="hidden lg:block font-medium text-sm">
                Account
              </span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="group flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-all duration-300 transform hover:scale-105 relative"
            >
              <div className="relative p-2 rounded-full bg-gray-100 group-hover:bg-red-50 transition-all duration-300">
                <FontAwesomeIcon
                  icon={faHeart}
                  className="text-lg group-hover:text-red-500 transition-colors duration-300"
                />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg animate-pulse">
                  2
                </span>
              </div>
              <span className="hidden lg:block font-medium text-sm">
                Wishlist
              </span>
            </Link>

            {/* Shopping Cart */}
            <Link
              to="/cart"
              className="group flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-105 relative"
            >
              <div className="relative p-2 rounded-full bg-gray-100 group-hover:bg-blue-50 transition-all duration-300">
                <FontAwesomeIcon
                  icon={faShoppingCart}
                  className="text-lg group-hover:text-blue-600 transition-colors duration-300"
                />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg animate-bounce">
                  3
                </span>
              </div>
              <span className="hidden lg:block font-medium text-sm">Cart</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden group p-2 rounded-full bg-gray-100 hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              <FontAwesomeIcon
                icon={faBars}
                className="text-lg group-hover:rotate-90 transition-transform duration-300"
              />
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden mt-4">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              name="search"
              placeholder="Search products..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 transition duration-300"
            >
              🔍
            </button>
          </form>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-t border-gray-700 shadow-lg">
        <div className="container mx-auto px-4">
          <ul
            className={`${
              isMenuOpen ? "block" : "hidden"
            } md:flex md:space-x-1 py-3`}
          >
            <li>
              <Link
                to="/"
                className="group relative block py-3 px-4 text-gray-300 hover:text-white font-medium transition-all duration-300 rounded-lg hover:bg-white/10 backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FontAwesomeIcon icon={faHome} className="text-sm" />
                  <span>Home</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="group relative block py-3 px-4 text-gray-300 hover:text-white font-medium transition-all duration-300 rounded-lg hover:bg-white/10 backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FontAwesomeIcon icon={faBoxes} className="text-sm" />
                  <span>Products</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
            </li>
            <li>
              <Link
                to="/products?category=electronics"
                className="group relative block py-3 px-4 text-gray-300 hover:text-white font-medium transition-all duration-300 rounded-lg hover:bg-white/10 backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FontAwesomeIcon icon={faMobileAlt} className="text-sm" />
                  <span>Electronics</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
            </li>
            <li>
              <Link
                to="/products?category=fashion"
                className="group relative block py-3 px-4 text-gray-300 hover:text-white font-medium transition-all duration-300 rounded-lg hover:bg-white/10 backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FontAwesomeIcon icon={faTshirt} className="text-sm" />
                  <span>Fashion</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
            </li>
            <li>
              <Link
                to="/deals"
                className="group relative block py-3 px-4 text-orange-400 hover:text-orange-300 font-bold transition-all duration-300 rounded-lg hover:bg-orange-500/20 backdrop-blur-sm animate-pulse hover:animate-none"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FontAwesomeIcon
                    icon={faFire}
                    className="text-sm text-red-500"
                  />
                  <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent font-extrabold">
                    HOT DEALS
                  </span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </Link>
            </li>
            <li className="md:ml-auto">
              <Link
                to="/admin/products"
                className="group relative block py-3 px-4 text-gray-400 hover:text-green-400 font-medium transition-all duration-300 rounded-lg hover:bg-green-500/10 backdrop-blur-sm border border-gray-700 hover:border-green-500/50"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FontAwesomeIcon icon={faCog} className="text-sm" />
                  <span>Admin</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
