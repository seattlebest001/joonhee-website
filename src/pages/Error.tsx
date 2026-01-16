import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

const Error = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    // Refresh the current route
    navigate(0);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4" role="main" aria-labelledby="error-title">
      <Helmet>
        <title>Error - Something Went Wrong | Joonhee Ahana</title>
        <meta name="description" content="We encountered an unexpected error. Our team has been notified and is working to fix it." />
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
          Something Went Wrong
        </h2>
        <p className="text-gray-600 mb-4">
          We encountered an unexpected error while processing your request.
          Our team has been notified and is working to fix the issue.
        </p>
        <div className="bg-gray-50 p-4 rounded-lg mb-8">
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            You can try:
          </h3>
          <ul className="text-gray-600 text-left list-disc list-inside space-y-2">
            <li>Refreshing the page</li>
            <li>Clearing your browser cache</li>
            <li>Coming back in a few minutes</li>
            <li>Contacting us if the problem persists</li>
          </ul>
        </div>
        <div className="space-x-4">
          <button
            onClick={handleRetry}
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Try again"
          >
            <span className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5" />
              Try Again
            </span>
          </button>
          <Link
            to="/contact"
            className="inline-block border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Contact support for help"
          >
            Contact Support
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Error;