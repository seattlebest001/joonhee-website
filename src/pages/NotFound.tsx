import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const NotFound = () => {
  useEffect(() => {
    // Optional: Track 404 errors
    console.error('404 Error: Page not found -', window.location.pathname);
  }, []);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4" role="main" aria-labelledby="error-title">
      <Helmet>
        <title>404 - Page Not Found | Joonhee Ahana</title>
        <meta name="description" content="We couldn't find the page you're looking for, but we're here to help." />
      </Helmet>
      <motion.div 
        className="text-center max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 id="error-title" className="text-6xl font-bold text-gray-900 mb-4">
          Oops!
        </h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          We've Lost This Page
        </h2>
        <p className="text-gray-600 mb-4">
          We're sorry, but the page you're looking for seems to have wandered off.
          Don't worry though - we're here to help you find your way back!
        </p>
        <div className="bg-gray-50 p-4 rounded-lg mb-8">
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            You might want to:
          </h3>
          <ul className="text-gray-600 text-left list-disc list-inside space-y-2">
            <li>Double-check the URL for any typos</li>
            <li>Return to our homepage and start fresh</li>
            <li>Contact us if you need assistance</li>
          </ul>
        </div>
        <div className="space-x-4">
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            aria-label="Return to homepage"
          >
            Return Home
          </Link>
          <Link
            to="/contact"
            className="inline-block border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
            aria-label="Contact us for help"
          >
            Contact Us
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;