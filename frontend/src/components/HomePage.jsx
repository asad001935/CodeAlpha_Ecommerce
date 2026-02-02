import React from 'react';
import { Link } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
import { ShoppingBag, Star, Truck, ShieldCheck } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-white py-20 px-6 text-center shadow-md">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Discover Your Next Favorite Product
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          Explore high-quality items from top categories with fast delivery
        </p>
        <Link to="/product-list">
          <button className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-md hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300">Shop Now</button>
        </Link>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-gray-200">
        <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow">
          <Truck size={32} className="text-blue-600 mb-2" />
          <h3 className="font-semibold">Fast Delivery</h3>
          <p className="text-sm text-gray-500 text-center">Get your products quickly and safely</p>
        </div>
        <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow">
          <ShieldCheck size={32} className="text-green-600 mb-2" />
          <h3 className="font-semibold">Secure Payments</h3>
          <p className="text-sm text-gray-500 text-center">Your data and money are safe with us</p>
        </div>
        <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow">
          <Star size={32} className="text-yellow-500 mb-2" />
          <h3 className="font-semibold">Top Rated Products</h3>
          <p className="text-sm text-gray-500 text-center">Customer favorites curated for you</p>
        </div>
        <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow">
          <ShoppingBag size={32} className="text-purple-600 mb-2" />
          <h3 className="font-semibold">Easy Returns</h3>
          <p className="text-sm text-gray-500 text-center">Simple return policy for a worry-free experience</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          New Arrivals Are Here
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Browse the latest collection and grab your favorite picks before they're gone.
        </p>
        <Link to="/product-list">
          <button variant="outline" className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-md hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            View Products
          </button>
        </Link>
      </section>
    </div>
  );
};

export default HomePage;