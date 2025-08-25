import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "https://via.placeholder.com/300x300?text=Headphones",
      originalPrice: 149.99,
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 199.99,
      image: "https://via.placeholder.com/300x300?text=Smart+Watch",
      originalPrice: 249.99,
    },
    {
      id: 3,
      name: "Laptop Stand",
      price: 49.99,
      image: "https://via.placeholder.com/300x300?text=Laptop+Stand",
      originalPrice: 69.99,
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: 79.99,
      image: "https://via.placeholder.com/300x300?text=Gaming+Mouse",
      originalPrice: 99.99,
    },
  ];

  const categories = [
    { name: "Electronics", icon: "📱", color: "bg-blue-100" },
    { name: "Fashion", icon: "👕", color: "bg-pink-100" },
    { name: "Home & Garden", icon: "🏠", color: "bg-green-100" },
    { name: "Sports", icon: "⚽", color: "bg-orange-100" },
    { name: "Books", icon: "📚", color: "bg-purple-100" },
    { name: "Beauty", icon: "💄", color: "bg-red-100" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800 text-white py-32 mt-16 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-300 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-blue-300 rounded-full blur-lg"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
              Discover
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Amazing Products
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed text-blue-100">
              Shop the latest trends and find exactly what you're looking for
              with our curated collection of premium products at unbeatable
              prices.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mb-12 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">10k+</div>
                <div className="text-sm text-blue-200">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">500+</div>
                <div className="text-sm text-blue-200">Premium Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">24/7</div>
                <div className="text-sm text-blue-200">Customer Support</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/products"
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:from-yellow-300 hover:to-orange-400 transition duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                🛍️ Shop Now
              </Link>
              <button className="border-2 border-white/30 backdrop-blur-sm bg-white/10 px-10 py-4 rounded-full font-semibold text-lg hover:bg-white/20 hover:border-white/50 transition duration-300 transform hover:scale-105">
                📖 Learn More
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex justify-center items-center space-x-8 mt-12 text-sm text-blue-200">
              <div className="flex items-center space-x-2">
                <span>🚚</span>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🔒</span>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>↩️</span>
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-10 animate-bounce delay-1000">
          <div className="w-8 h-8 bg-yellow-400 rounded-full opacity-70"></div>
        </div>
        <div className="absolute bottom-32 left-20 animate-pulse">
          <div className="w-6 h-6 bg-purple-300 rounded-full opacity-60"></div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to="/products"
                className={`${category.color} p-6 rounded-lg text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1`}
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-800">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Link
              to="/products"
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              View All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-green-600">
                        ${product.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                    </div>
                    <span className="bg-red-500 text-white px-2 py-1 rounded text-xs">
                      Save{" "}
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )}
                      %
                    </span>
                  </div>
                  <Link
                    to={`/products/${product.id}`}
                    className="w-full bg-blue-600 text-white py-2 mt-4 rounded hover:bg-blue-700 transition duration-300 block text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Free Shipping</h3>
              <p className="mb-4">
                On orders over $50. Fast and reliable delivery to your doorstep.
              </p>
              <Link
                to="/products"
                className="bg-white text-green-600 px-6 py-2 rounded font-semibold hover:bg-gray-100 transition duration-300"
              >
                Shop Now
              </Link>
            </div>
            <div className="bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Special Offers</h3>
              <p className="mb-4">
                Subscribe to our newsletter and get 20% off your first order.
              </p>
              <button className="bg-white text-purple-600 px-6 py-2 rounded font-semibold hover:bg-gray-100 transition duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and secure delivery within 2-3 business days.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💯</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">
                Premium quality products with manufacturer warranty.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">
                Safe and secure payment processing with SSL encryption.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
