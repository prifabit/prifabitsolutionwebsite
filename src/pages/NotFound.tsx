
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, MessageCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | PriFab IT Solutions</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to PriFab IT Solutions homepage or explore our services." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white flex items-center justify-center relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h1 className="text-9xl lg:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
              404
            </h1>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Oops! Page Not Found
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
              The page you're looking for seems to have wandered off into the digital void.
              Don't worry, our expert team can help you find what you need!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Link
              to="/"
              className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
            >
              <Search className="mr-2 h-5 w-5" />
              Explore Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link
              to="/staff-augmentation"
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-300">Staff Augmentation</h3>
              <p className="text-blue-100 text-sm">Hire expert developers and scale your team</p>
            </Link>
            <Link
              to="/products"
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-300">AI Products</h3>
              <p className="text-blue-100 text-sm">Discover our AI-powered solutions</p>
            </Link>
            <a
              href="https://wa.me/917880097779"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-300">Get Help</h3>
              <p className="text-blue-100 text-sm">Contact our expert team</p>
            </a>
          </div>
        </div>

        {/* Get Connected Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <a
            href="https://wa.me/917880097779"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110 flex items-center space-x-2"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="hidden group-hover:block font-semibold">Get Help</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default NotFound;