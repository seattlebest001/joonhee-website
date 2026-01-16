import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Award, Users, Leaf, Sun, Star } from 'lucide-react';
import { ScrollReveal } from '../components/shared/ScrollReveal';
import outdoorFront from '../assets/Outdoor - Front.webp';

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

interface Value {
  icon: JSX.Element;
  title: string;
  description: string;
}

const AboutUs = () => {
  const values: Value[] = [
    {
      icon: <Heart className="h-8 w-8 text-amber-400" />,
      title: 'Family-Centered Care',
      description: 'Every resident becomes part of our extended family, receiving thoughtful, personalized care that honors their dignity.',
    },
    {
      icon: <Sun className="h-8 w-8 text-amber-400" />,
      title: 'Cultural Heritage',
      description: "We celebrate diversity and provide culturally-sensitive care that respects each resident's background and traditions.",
    },
    {
      icon: <Star className="h-8 w-8 text-amber-400" />,
      title: 'Professional Excellence',
      description: 'Our experienced team maintains the highest standards of care through continuous training and dedication.',
    },
    {
      icon: <Heart className="h-8 w-8 text-amber-400" />,
      title: 'Compassionate Support',
      description: 'We provide 24/7 care with empathy and understanding, ensuring comfort and peace of mind.',
    },
  ];

  const certifications = [
    'Washington State Licensed Adult Family Home',
    'Certified Care Home Operators',
    'CPR & First Aid Certified Staff'
  ];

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
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${outdoorFront})`,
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
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              About Us
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed text-gray-100 font-light"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              At Joonhee Ahana, our story begins with the meaning of our name - 'beautiful joy' and 'first ray of sunlight.' Founded with a vision to provide exceptional senior care, we combine professional expertise with the warmth of family.
            </motion.p>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed text-amber-200 font-light italic"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              Every senior deserves care that's as reliable as the daily sunrise and as nurturing as family love.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Mission Statement */}
      {/* Mission Statement with Visual Elements */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center space-y-16">
              <div className="space-y-6">
                <h2 className="text-5xl font-bold text-green-950">Our Mission</h2>
                <p className="text-2xl text-amber-600 italic font-light">
                  Our mission mirrors the rising sun - bringing warmth, light, and renewed energy each day.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Heart className="h-12 w-12 text-green-600" />,
                    text: "Delivering professional care with family-like devotion"
                  },
                  {
                    icon: <Users className="h-12 w-12 text-green-600" />,
                    text: "Honoring cultural heritage and personal dignity"
                  },
                  {
                    icon: <Sun className="h-12 w-12 text-green-600" />,
                    text: "Creating moments of joy and connection"
                  },
                  {
                    icon: <Star className="h-12 w-12 text-green-600" />,
                    text: "Supporting independence while ensuring safety"
                  },
                  {
                    icon: <Heart className="h-12 w-12 text-green-600" />,
                    text: "Treating each resident as our own family"
                  },
                  {
                    icon: <Leaf className="h-12 w-12 text-green-600" />,
                    text: "Nurturing growth and well-being every day"
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex flex-col items-center space-y-4">
                      <div className="transform group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <p className="text-lg text-gray-700 font-medium">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
                Like our name's meaning of 'never-ending passion,' we dedicate ourselves to continuous excellence, ensuring each resident experiences the perfect balance of professional support and family warmth.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values with Enhanced Visual Design */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-5xl font-bold text-green-950">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide our care and shape our community
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div 
                  className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100 group"
                  whileHover={{ y: -5 }}
                >
                  <div className="mb-6 bg-green-50 p-4 rounded-2xl inline-block transform group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-green-950">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet The Team */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-5xl font-bold text-green-950">Meet The Joonhee Ahana Team</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our dedicated team brings together expertise and compassion
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            {/* Navee */}
            <ScrollReveal>
              <motion.div
                className="bg-[#f9f5f1] rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-2/5 h-[300px] bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
                    <Award className="h-24 w-24 text-amber-400 opacity-30" />
                  </div>
                  <div className="w-full md:w-3/5 p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">Navee D.</h3>
                    <p className="text-sm uppercase tracking-wider text-amber-600 mb-4">FOUNDER, DIRECTOR</p>
                    <p className="text-gray-600 leading-relaxed">
                      Navee serves as Entity Representative and Resident Manager at Joonhee Ahana. She has dedicated her career to enhancing the quality of life for elderly individuals and children. Her genuine commitment to serving others is fundamental to the compassionate care she delivers.
                    </p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Future Care Specialist */}
            <ScrollReveal>
              <motion.div
                className="bg-[#f9f5f1] rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-2/5 h-[300px] bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <Users className="h-24 w-24 text-green-600 opacity-30" />
                  </div>
                  <div className="w-full md:w-3/5 p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">Future Team Member</h3>
                    <p className="text-sm uppercase tracking-wider text-amber-600 mb-4">CARE SPECIALIST</p>
                    <p className="text-gray-600 leading-relaxed">
                      We're growing our team of dedicated caregivers. This position will be filled by a compassionate professional who shares our commitment to providing exceptional care and creating a nurturing environment for our residents.
                    </p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Certifications with Enhanced Design */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center space-y-16">
              <div className="space-y-6">
                <h2 className="text-5xl font-bold text-green-950">Licensed & Certified</h2>
                <p className="text-xl text-gray-600">
                  Our commitment to excellence is backed by professional certifications
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex flex-col items-center space-y-4">
                      <div className="transform group-hover:scale-110 transition-transform duration-300">
                        <Award className="h-12 w-12 text-amber-400" />
                      </div>
                      <p className="text-lg font-medium text-gray-700">{cert}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;