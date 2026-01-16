import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Clock, Home, Activity, Brain, Users, Star, ChevronRight } from 'lucide-react';
import { ScrollReveal } from '../components/shared/ScrollReveal';

import dining from '../assets/Dining.webp';
import garden from '../assets/garden.webp';
import privateRoom from '../assets/Bedroom 1.webp';
import bathroom from '../assets/Bathroom.webp';
import livingRoom from '../assets/Living room.webp';
import entry from '../assets/Outdoor - Front.webp';
import bedroom4 from '../assets/Bedroom 4.webp';
import bedroom5 from '../assets/Bedroom 5.webp';
import bedroom10 from '../assets/Bedroom 10.webp';
import patio from '../assets/patio.webp';

const galleryImages = [
  {
    src: dining,
    alt: "Dining Area in our Adult Family Home Everett WA",
    title: "Dining Area - Premium Senior Living",
    description: "Elegant dining space in our small senior care facility in Everett"
  },
  {
    src: garden,
    alt: "Garden at our Long-term Care Facility Everett Washington",
    title: "Garden - Senior Care Home Snohomish County",
    description: "Our peaceful outdoor sanctuary for residents to enjoy"
  },
  {
    src: patio,
    alt: "Patio at our 24-hour Elder Care Everett",
    title: "Patio - Medicare Accepted Adult Family Home",
    description: "Relaxing outdoor patio space at our Everett senior living facility"
  },
  {
    src: livingRoom,
    alt: "Living Room in our Memory Care Everett",
    title: "Living Room - 24-Hour Elder Care",
    description: "Spacious and comfortable common area in our Snohomish County care home"
  },
  {
    src: bathroom,
    alt: "Bathroom with Medication Management Senior Home",
    title: "Bathroom - Accessible Facilities",
    description: "Modern, accessible bathroom facilities in our Everett care facility"
  },
  {
    src: privateRoom,
    alt: "Private Room",
    title: "Private Room",
    description: "Comfortable and personalized living quarters"
  },
  {
    src: entry,
    alt: "Entry",
    title: "Entry",
    description: "Welcoming entrance to our warm and inviting home"
  },
  {
    src: bedroom4,
    alt: "Private Room",
    title: "Private Room",
    description: "Comfortable and spacious private living space"
  },
  {
    src: bedroom5,
    alt: "Private Room",
    title: "Private Room",
    description: "Peaceful and comfortable private quarters"
  },
  {
    src: bedroom10,
    alt: "Private Room",
    title: "Private Room",
    description: "Cozy and welcoming private living quarters"
  }
];

const OurHome = () => {
  useEffect(() => {
    // Check if URL has #daily-life hash
    if (window.location.hash === '#daily-life') {
      // Get the section element
      const sectionElement = document.getElementById('daily-life');
      if (sectionElement) {
        // Add a small delay to ensure the page is fully loaded
        setTimeout(() => {
          sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []); // Empty dependency array means this runs once when component mounts

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Parallax */}
      <motion.section
        id="hero"
        className="relative h-[90vh] flex items-center justify-center bg-green-950 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${dining})`,
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute inset-0 bg-green-950/70 backdrop-blur-sm" />
        </motion.div>
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center space-y-8"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Small Senior Care Facility in Everett
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto font-light"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Discover the unique aspects of daily life in our long-term care facility in Everett, Washington, where every day brings new opportunities for engagement and personal growth.
            </motion.p>
            <motion.p
              className="text-xl md:text-2xl text-amber-200 max-w-3xl mx-auto font-light italic"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              A vibrant community where every moment matters
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Grid */}
      <section id="daily-life" className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-green-950 mb-4">Premium Senior Living in Everett, WA</h2>
              <p className="text-2xl text-amber-600 italic font-light">
                Discover the engaging activities and personalized care in our adult family home that make each day special
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 24/7 Personalized Care */}
            <ScrollReveal delay={0.1}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-950 mb-4">24-Hour Elder Care in Everett</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Round-the-clock assistance with daily activities in our Everett facility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Customized care plans tailored to individual needs in our small senior care facility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Comprehensive medication management and health monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Mobility support and transfer assistance by trained caregivers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Immediate response to care needs in our long-term care facility</span>
                  </li>
                </ul>
              </motion.div>
            </ScrollReveal>

            {/* Comfort & Lifestyle */}
            <ScrollReveal delay={0.2}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                  <Home className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-950 mb-4">Comfort & Lifestyle</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Delicious, nutritious meals and snacks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Special dietary accommodations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Comprehensive housekeeping services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Personal laundry and linen service</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Comfortable, home-like environment</span>
                  </li>
                </ul>
              </motion.div>
            </ScrollReveal>

            {/* Professional Healthcare */}
            <ScrollReveal delay={0.3}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-950 mb-4">Medicare Accepted Adult Family Home</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Coordination with Medicare-approved visiting nurses and therapists</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Regular health assessments and monitoring by healthcare professionals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Specialized care for complex medical needs in our Everett facility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Seamless communication with medical practitioners in Snohomish County</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Professional medication management and oversight for seniors</span>
                  </li>
                </ul>
              </motion.div>
            </ScrollReveal>

            {/* Enriching Activities */}
            <ScrollReveal delay={0.4}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                  <Activity className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-950 mb-4">Enriching Activities</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Live music performances</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Diverse social and culture events</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Therapeutic and creative arts programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Gentle exercise and outdoor activities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Engaging social interactions</span>
                  </li>
                </ul>
              </motion.div>
            </ScrollReveal>

            {/* Memory Care Excellence */}
            <ScrollReveal delay={0.5}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                  <Brain className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-950 mb-4">Memory Care Everett - Excellence in Dementia Support</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Dedicated dementia-trained staff in our Everett facility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Secure, nurturing environment for memory care residents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Engaging memory-enhancing activities tailored to individual needs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Family support and education programs for Snohomish County residents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Specialized memory care planning with 24-hour supervision</span>
                  </li>
                </ul>
                <Link
                  to="/services/memory-care"
                  className="inline-flex items-center mt-4 text-amber-600 hover:text-amber-700 font-medium"
                >
                  Learn more about our specialized Memory Care services
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </motion.div>
            </ScrollReveal>

            {/* Family-Centered */}
            <ScrollReveal delay={0.6}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-950 mb-4">Family-Centered</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Regular family updates and care meetings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Open-door policy for family visits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Complimentary family lunches</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Collaborative care planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Family support resources</span>
                  </li>
                </ul>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-green-950 mb-4">Living Spaces</h2>
              <p className="text-2xl text-amber-600 italic font-light">
                Take a closer look at the spaces where our residents spend their daily lives
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="relative rounded-3xl overflow-hidden aspect-[4/3] group shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <img
                    src={image.src}
                    alt={`${image.alt} - Adult Family Home in Everett, WA - Snohomish County Senior Care`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{image.title}</h3>
                      <p className="text-gray-200">{image.description}</p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Care Philosophy */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-5xl font-bold text-green-950 mb-6">A Day in the Life</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Each day at Joonhee Ahana is filled with opportunities for engagement and joy. From morning exercise sessions to afternoon social activities, and evening relaxation programs, our residents enjoy a balanced and fulfilling daily routine that promotes both independence and community connection.
              </p>
              <p className="text-xl text-amber-600 italic font-light">
                Experience a lifestyle where every day brings new opportunities for meaningful interactions and personal growth. <Link to="/" className="underline hover:text-amber-700">Visit our homepage</Link> to learn more about our senior living community.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default OurHome;
