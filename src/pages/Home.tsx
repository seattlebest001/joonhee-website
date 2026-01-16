import React, { Suspense, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, LazyMotion, domAnimation } from 'framer-motion';
import { ScrollReveal } from '../components/shared/ScrollReveal';
import { ContactForm } from '../components/shared/ContactForm';
import { images, preloadCriticalImages, preloadImages } from '../utils/images';
import { OptimizedImage } from '../components/shared/OptimizedImage';
import {
  Heart, HomeIcon, Users, Clock, Star,
  ChevronRight, Phone, Mail, MapPin
} from 'lucide-react';

// TypeScript interfaces
interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Testimonial {
  content: string;
  author: string;
  relation: string;
  image: string;
}

const Home: React.FC = () => {
  // Preload critical images on component mount
  useEffect(() => {
    // Preload critical images immediately
    preloadCriticalImages();
    
    // Preload gallery images after a short delay
    const timer = setTimeout(() => {
      const galleryImages = [
        images.livingRoom.src,
        images.bedroom.src,
        images.garden.src,
        images.entry.src
      ];
      preloadImages(galleryImages);
    }, 1000); // 1 second delay
    
    return () => clearTimeout(timer);
  }, []);

  // Features data
  const features: Feature[] = [
    {
      icon: <Heart className="h-8 w-8 text-amber-400" aria-hidden="true" />,
      title: 'Compassionate Care',
      description: 'Our dedicated team provides personalized attention and emotional support for every resident, ensuring their comfort and well-being.',
    },
    {
      icon: <HomeIcon className="h-8 w-8 text-amber-400" aria-hidden="true" />,
      title: 'Home Environment',
      description: 'We create a comfortable, safe, and welcoming living space that truly feels like home, with modern amenities and cozy touches.',
    },
    {
      icon: <Users className="h-8 w-8 text-amber-400" aria-hidden="true" />,
      title: 'Family Atmosphere',
      description: 'Our community fosters meaningful connections between residents, staff, and families, creating lasting bonds and support networks.',
    },
    {
      icon: <Clock className="h-8 w-8 text-amber-400" aria-hidden="true" />,
      title: '24/7 Support',
      description: 'Professional caregivers provide round-the-clock assistance, ensuring peace of mind for residents and their families.',
    },
  ];

  // const testimonials: Testimonial[] = [
  //   {
  //     content: "As an Everett resident, I'm grateful to have found such exceptional senior care right here in our community. The owner Navee, treats my mother like family, and she's thrived since moving to this wonderful senior home.",
  //     author: "Sarah K.",
  //     relation: "Daughter of Resident",
  //     image: "/path/to/testimonial1.jpg"
  //   },
  //   {
  //     content: "After researching many senior living options in Washington state, we chose Joonhee Ahana for its outstanding reputation in Everett. The staff's dedication to cultural sensitivity and professional care has exceeded our expectations.",
  //     author: "David L.",
  //     relation: "Snohomish County Family",
  //     image: "/path/to/testimonial2.jpg"
  //   },
  //   {
  //     content: "The location in Everett is perfect - close to Providence Medical Center and local amenities. As a family from Snohomish County, we appreciate having such high-quality senior care right here in our community.",
  //     author: "Michael R.",
  //     relation: "Washington State Resident",
  //     image: "/path/to/testimonial3.jpg"
  //   },
  // ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Parallax */}
      <LazyMotion features={domAnimation}>
        <motion.section
          id="hero"
          className="hero-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0">
            <OptimizedImage
              src={images.outdoorFront.src}
              alt="24-Hour Elder Care Facility in North Millcreek/Silverlake, WA - Joonhee Ahana Senior Living Exterior"
              width={1920}
              height={1080}
              priority={true}
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-green-950/70 backdrop-blur-sm" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="hero-content"
            >
              <motion.h1
                className="hero-title"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Compassionate 24-Hour Elder Care  
in Mill Creek & Silver Lake

              </motion.h1>
              <motion.p
                className="hero-subtitle"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                Experience premium senior living in our small, family-oriented adult family home in Snohomish County
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <Link
                  to="/contact#contact-form"
                  className="primary-button group"
                >
                  Schedule a Tour
                  <ChevronRight className="button-icon" />
                </Link>
                <Link
                  to="/our-home#daily-life"
                  className="secondary-button group"
                >
                  Learn More
                  <ChevronRight className="button-icon" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </LazyMotion>

      {/* Features Section */}
      <section className="section-container section-bg-gradient">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="section-content">
          <ScrollReveal>
            <div className="section-header">
              <h2 className="section-title">
                Premium Senior Living in North Millcreek/Silverlake
              </h2>
              <p className="section-subtitle">
                We provide comprehensive care including medication management and memory care services that focus on dignity, comfort, and quality of life
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="feature-card group"
                  whileHover={{ y: -5 }}
                >
                  <div className="feature-icon-container">
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  {feature.title === 'Compassionate Care' && (
                    <Link
                      to="/services/memory-care"
                      className="inline-flex items-center mt-4 text-amber-600 hover:text-amber-700 font-medium group"
                    >
                      Learn about our Memory Care
                      <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  )}
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="section-container section-bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_70%)]" />
        <div className="section-content">
          <ScrollReveal>
            <div className="section-header">
              <h2 className="section-title">
                Trusted by Families
              </h2>
              <p className="section-subtitle">
                Hear from families who have experienced our commitment to exceptional care
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <motion.div
                  className="testimonial-card group"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-green-600">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="testimonial-author">{testimonial.author}</p>
                      <p className="testimonial-relation">{testimonial.relation}</p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-amber-400 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="testimonial-content">"{testimonial.content}"</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* Photo Gallery */}
      <section className="section-container section-bg-gradient">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#f0fdf4,_transparent_70%)]" />
        <div className="section-content">
          <ScrollReveal>
            <div className="section-header">
              <h2 className="section-title">
                Our Facilities
              </h2>
              <p className="section-subtitle">
                Take a virtual tour of our welcoming spaces designed for comfort and care
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                src: images.livingRoom.src,
                alt: images.livingRoom.alt,
                width: images.livingRoom.width,
                height: images.livingRoom.height,
                title: 'Common Area',
                desc: 'A spacious and welcoming living space in our adult family home in North Millcreek/Silverlake'
              },
              {
                src: images.bedroom.src,
                alt: 'Private Room in our Small Senior Care Facility in North Millcreek/Silverlake',
                width: images.bedroom.width,
                height: images.bedroom.height,
                title: 'Private Room',
                desc: 'Comfortable and personalized living quarters in our premium senior living facility'
              },
              {
                src: images.garden.src,
                alt: 'Garden Area at our Memory Care Facility in North Millcreek/Silverlake',
                width: images.garden.width,
                height: images.garden.height,
                title: 'Garden Area',
                desc: 'Beautiful outdoor space for relaxation at our Snohomish County senior care home'
              },
              {
                src: images.entry.src,
                alt: 'Entrance to our Medicare Accepted Adult Family Home in North Millcreek/Silverlake',
                width: images.entry.width,
                height: images.entry.height,
                title: 'Entry',
                desc: 'Welcoming entrance to our long-term care facility in North Millcreek/Silverlake, Washington'
              }
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <motion.div
                  className="relative rounded-3xl overflow-hidden aspect-[4/3] group shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <OptimizedImage
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loadingStrategy="lazy"
                    quality={85}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-200">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-container section-bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_70%)]" />
        <div className="section-content">
          <ScrollReveal>
            <div className="section-header">
              <h2 className="section-title">
                Senior Care Home in Snohomish County
              </h2>
              <p className="section-subtitle">
                Ideally located in North Millcreek/Silverlake - providing long-term care facility services throughout Snohomish County
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal>
              <div className="space-y-6">
                <h3 className="text-3xl font-semibold text-green-950">Our Community</h3>
                <p className="text-gray-600 leading-relaxed">
                  Nestled in a peaceful neighborhood in North Millcreek/Silverlake, Washington our adult family home offers the perfect blend of tranquility and accessibility. Located in Snohomish County, we're just minutes away from Providence Regional Medical Center and local amenities.
                </p>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-400" />
                    <span>Minutes from Providence Regional Medical Center</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-400" />
                    <span>Easy access to I-5 and local shopping centers</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-400" />
                    <span>Close to parks and recreational areas</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-400" />
                    <span>Serving all of Snohomish County</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="space-y-6">
                <h3 className="text-3xl font-semibold text-green-950">Why Choose Us</h3>
                <p className="text-gray-600 leading-relaxed">
                  As one of North Millcreek/Silverlake's premier senior living facilities, we pride ourselves on providing exceptional care that combines the comfort of home with professional expertise. Our location in Snohomish County makes us an ideal choice for families throughout Washington state.
                </p>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-amber-400" />
                    <span>Family-owned and operated in North Millcreek/Silverlake</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-amber-400" />
                    <span>Strong ties to the local medical community</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <HomeIcon className="h-5 w-5 text-amber-400" />
                    <span>Peaceful residential setting</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-amber-400" />
                    <span>24/7 care in Snohomish County</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Detailed Services Section - Added to improve text-to-HTML ratio */}
      <section className="section-container section-bg-white">
        <div className="section-content">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
              <h2 className="section-title text-center mb-8">
                Comprehensive Elder Care Services in North Millcreek/Silverlake
              </h2>
              
              <div className="prose prose-lg max-w-none text-gray-600">
                <p>
                  At Joonhee Ahana, we understand that choosing the right care for your loved one is one of the most important decisions you'll make. Our 24-hour elder care facility in North Millcreek/Silverlake, Washington provides comprehensive services tailored to meet the unique needs of each resident.
                </p>
                
                <p>
                  Our adult family home offers a warm, nurturing environment where seniors receive personalized attention and support. Unlike larger institutions, our small senior care facility maintains a high caregiver-to-resident ratio, ensuring that each person receives the individualized care they deserve.
                </p>
                
                <h3 className="text-2xl font-semibold text-green-950 mt-6 mb-4">Specialized Care Services</h3>
                
                <p>
                  We provide a wide range of specialized services, including memory care for those with Alzheimer's and dementia, medication management, assistance with daily activities, and 24/7 monitoring. Our team of compassionate caregivers is trained to address the physical, emotional, and social needs of our residents.
                </p>
                
                <p>
                  As a Medicare-accepted adult family home in North Millcreek/Silverlake, we work closely with healthcare providers to ensure seamless coordination of care. Our location in Snohomish County makes us accessible to families throughout the region, and our commitment to excellence has made us a trusted name in senior care.
                </p>
                
                <h3 className="text-2xl font-semibold text-green-950 mt-6 mb-4">Our Approach to Senior Living</h3>
                
                <p>
                  We believe that quality of life extends beyond basic care. That's why we offer engaging activities, nutritious meals prepared to accommodate dietary preferences and restrictions, and comfortable living spaces designed with safety and accessibility in mind.
                </p>
                
                <p>
                  Our long-term care facility in North Millcreek/Silverlake, Washington is more than just a place to live—it's a community where seniors can thrive, maintain their dignity, and enjoy meaningful connections with others. We invite you to experience the difference that personalized, compassionate care can make in your loved one's life.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="section-container bg-gradient-to-b from-green-950 to-green-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_90%)] opacity-10" />
        <div className="section-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="text-white space-y-6">
                <h2 className="text-5xl font-bold mb-6">
                  Ready to Learn More?
                </h2>
                <p className="text-xl text-gray-200 mb-8">
                  Schedule a tour today and discover the perfect home for your loved one. Our team is here to answer all your questions.
                </p>
                <div className="space-y-4">
                  <motion.a
                    href="tel:+12065817454"
                    className="flex items-center gap-4 hover:text-amber-400 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <Phone className="h-6 w-6 text-amber-400" />
                    <span>(206) 581-7454</span>
                  </motion.a>
                  <motion.a
                    href="mailto:Navee@JoonheeAhana.com"
                    className="flex items-center gap-4 hover:text-amber-400 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <Mail className="h-6 w-6 text-amber-400" />
                    <span>Navee@JoonheeAhana.com</span>
                  </motion.a>
                  <motion.div
                    className="flex items-center gap-4"
                    whileHover={{ x: 5 }}
                  >
                    <MapPin className="h-6 w-6 text-amber-400" />
                    <span>2428 96th PL SE Everett, WA 98208</span>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div
                className="bg-white p-8 rounded-3xl shadow-lg"
                whileHover={{ y: -5 }}
              >
                <ContactForm simplified className="space-y-6" />
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
