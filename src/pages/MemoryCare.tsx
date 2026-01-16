import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/shared/ScrollReveal';
import { Brain, Star, Heart, Users, ChevronRight, Phone } from 'lucide-react';
import { OptimizedImage } from '../components/shared/OptimizedImage';
import { ContactForm } from '../components/shared/ContactForm';
import bedroom5 from '../assets/Bedroom 5.webp';
import livingRoom from '../assets/Living room.webp';

const MemoryCare = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        id="hero"
        className="relative h-[90vh] flex items-center justify-center bg-green-950 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${livingRoom})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute inset-0 bg-green-950/70 backdrop-blur-sm" />
        </motion.div>
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-3xl mx-auto text-center space-y-8"
          >
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-amber-500/10 text-amber-300 text-sm font-medium"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Specialized Memory Care Services
            </motion.span>
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Memory Care Everett
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed text-gray-100 font-light"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              Compassionate, specialized care for seniors with memory impairments in our small senior care facility in Everett, Washington
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Memory Care Overview */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-5xl font-bold text-green-950 mb-6">
                Specialized Memory Care in Everett
              </h2>
              <p className="text-2xl text-amber-600 italic font-light">
                Providing exceptional care for seniors with Alzheimer's, dementia, and other memory impairments
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  At Joonhee Ahana, our memory care services in Everett, WA are designed to provide a safe, nurturing environment for seniors experiencing memory challenges. Our small senior care facility offers personalized attention that larger institutions simply cannot match.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our dedicated team is specially trained in memory care techniques and approaches, ensuring that each resident receives the support they need while maintaining their dignity and independence as much as possible.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Located in Snohomish County, our memory care program combines professional expertise with the warmth of family-style care, creating a truly unique approach to supporting seniors with memory impairments. <Link to="/" className="text-amber-600 hover:text-amber-700 font-medium">Learn more about our senior living community</Link>.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div
                className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl"
                whileHover={{ y: -5 }}
              >
                <OptimizedImage
                  src={bedroom5}
                  alt="Memory Care Room in our Everett, WA Adult Family Home"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Memory Care Features */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-5xl font-bold text-green-950 mb-6">
                Our Memory Care Approach
              </h2>
              <p className="text-2xl text-amber-600 italic font-light">
                Comprehensive support for memory care residents in our Everett facility
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain className="h-8 w-8 text-amber-400" />,
                title: "Specialized Memory Care Training",
                description: "Our staff receives ongoing training in the latest memory care techniques and approaches to provide the best possible care for residents with cognitive impairments."
              },
              {
                icon: <Heart className="h-8 w-8 text-amber-400" />,
                title: "Person-Centered Care",
                description: "We develop individualized care plans that focus on each resident's unique needs, preferences, and abilities, promoting dignity and quality of life."
              },
              {
                icon: <Users className="h-8 w-8 text-amber-400" />,
                title: "Family Involvement",
                description: "We encourage family participation in care planning and provide education and support for family members of residents with memory impairments."
              },
              {
                icon: <Star className="h-8 w-8 text-amber-400" />,
                title: "Structured Daily Routines",
                description: "Consistent daily schedules help reduce anxiety and confusion while promoting a sense of security and familiarity for memory care residents."
              },
              {
                icon: <Brain className="h-8 w-8 text-amber-400" />,
                title: "Cognitive Stimulation",
                description: "Engaging activities designed to stimulate memory, problem-solving, and cognitive function help maintain mental abilities and promote brain health."
              },
              {
                icon: <Heart className="h-8 w-8 text-amber-400" />,
                title: "Safe, Secure Environment",
                description: "Our memory care environment in Everett is designed with safety features that allow residents to move freely while remaining protected from wandering and other risks."
              }
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100 group"
                  whileHover={{ y: -5 }}
                >
                  <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-green-950">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Memory Care Benefits */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-5xl font-bold text-green-950 mb-6">
                Benefits of Our Memory Care Program
              </h2>
              <p className="text-2xl text-amber-600 italic font-light">
                Why families choose our memory care services in Everett, Washington
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                <h3 className="text-3xl font-bold text-green-950 mb-6">For Residents</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Enhanced quality of life through specialized care</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Reduced anxiety and agitation in a calm, structured environment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Maintained independence and dignity through person-centered care</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Improved social engagement with staff and other residents</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">24-hour supervision and assistance with daily activities</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                <h3 className="text-3xl font-bold text-green-950 mb-6">For Families</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Peace of mind knowing your loved one is receiving specialized care</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Relief from caregiver stress and burnout</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Education and support for understanding memory impairments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Regular updates and involvement in care planning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-amber-400 mt-1" />
                    <span className="text-gray-600">Convenient location in Snohomish County for easy visiting</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-32 bg-gradient-to-b from-green-950 to-green-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_90%)] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="text-white space-y-6">
                <h2 className="text-5xl font-bold mb-6">
                  Learn More About Our Memory Care Services
                </h2>
                <p className="text-xl text-gray-200 mb-8">
                  Contact us today to schedule a tour of our memory care facilities in Everett, WA. Our team is here to answer all your questions about our specialized memory care services.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-amber-400 text-green-950 px-8 py-4 rounded-full font-medium hover:bg-amber-300 transition-all duration-300 hover:scale-105"
                  >
                    <Phone className="h-5 w-5" />
                    Contact Us
                  </Link>
                  <Link
                    to="/our-home"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  >
                    Tour Our Facility
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg"
                whileHover={{ y: -5 }}
              >
                <h3 className="text-3xl font-bold text-green-950 mb-6">Request Information</h3>
                <ContactForm simplified className="space-y-6" />
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MemoryCare;