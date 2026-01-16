import React, { Suspense, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route, Outlet, useRouteError } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import { preloadImage, preloadImages, preloadCriticalImages as preloadAllCriticalImages } from './utils/images';
import { images } from './utils/images';

// Import Home component directly to prevent initial route timeout
import Home from './pages/Home';

// Lazy load other route components with prefetch
const AboutUs = React.lazy(() => import('./pages/AboutUs'));
const Contact = React.lazy(() => import('./pages/Contact'));
const FAQ = React.lazy(() => import('./pages/FAQ'));
const OurHome = React.lazy(() => import('./pages/OurHome'));
const MemoryCare = React.lazy(() => import('./pages/MemoryCare'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

// Improved preloading strategy for critical resources
const preloadCriticalResources = () => {
  // Use the centralized preload function from images.ts
  preloadAllCriticalImages();
  
  // Preload critical CSS
  const linkElement = document.createElement('link');
  linkElement.rel = 'preload';
  linkElement.as = 'style';
  linkElement.href = '/assets/css/index.css';
  document.head.appendChild(linkElement);
};

// Preload other routes after initial render with improved strategy
const preloadRoutes = () => {
  // Use requestIdleCallback if available, otherwise setTimeout
  const scheduleTask = window.requestIdleCallback ||
    ((cb) => setTimeout(cb, 1));
  
  scheduleTask(() => {
    // Preload routes in order of likely navigation
    const routes = [
      import('./pages/OurHome'),    // Most likely to be visited first
      import('./pages/Contact'),    // Second most likely
      import('./pages/AboutUs'),    // Third most likely
      import('./pages/FAQ'),        // Less likely
      import('./pages/MemoryCare'), // Less likely
      import('./pages/NotFound')    // Least likely
    ];
    
    // Stagger imports to avoid network congestion
    routes.forEach((route, index) => {
      setTimeout(() => {
        route.catch(() => {}); // Silently handle any preload errors
      }, index * 300); // 300ms between each route load
    });
  });
};

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
  </div>
);

// Error boundary component
const ErrorBoundary = () => {
  const error = useRouteError();
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Oops! Something went wrong.
        </h1>
        <p className="text-gray-600 mb-4">Please try refreshing the page.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-[#083b29] text-white px-4 py-2 rounded-md hover:bg-[#0f5940] transition-colors"
        >
          Refresh Page
        </button>
      </div>
    </div>
  );
};

// Create router with future flags
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<ErrorBoundary />}>
      <Route element={<Layout><Outlet /></Layout>}>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/our-home" element={<OurHome />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/services/memory-care" element={<MemoryCare />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>
  ),
  {
    future: {
      v7_relativeSplatPath: true
    }
  }
);

function App() {
  React.useEffect(() => {
    // Preload critical resources immediately
    preloadCriticalResources();
    
    // Start preloading other routes after a short delay
    const timer = setTimeout(() => {
      preloadRoutes();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <HelmetProvider>
      <Suspense fallback={<LoadingFallback />}>
        <RouterProvider
          router={router}
          fallbackElement={<LoadingFallback />}
        />
      </Suspense>
    </HelmetProvider>
  );
}

export default App;