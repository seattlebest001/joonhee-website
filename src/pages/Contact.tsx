import React from 'react';
import { Phone, Mail, Clock, MapPin, Printer } from 'lucide-react';
import { ScrollReveal } from '../components/shared/ScrollReveal';
import { motion } from 'framer-motion';
import { ContactForm } from '../components/shared/ContactForm';

interface ContactActionProps {
  href: string;
  text: string;
  type: 'phone' | 'email';
}

const ContactAction: React.FC<ContactActionProps> = ({ href, text, type }) => {
  const handleClick = (e: React.MouseEvent) => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (!isMobile && type === 'phone') {
      e.preventDefault();
      navigator.clipboard.writeText(href.replace('tel:', ''));
      alert('Phone number copied to clipboard!');
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="inline-flex items-center mt-2 text-amber-600 hover:text-amber-700 font-medium group"
      aria-label={`${type === 'phone' ? 'Call' : 'Email'} Joonhee Ahana Senior Living`}
    >
      {text}
      <span className="ml-1 text-lg transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
};

const Contact = () => {
  React.useEffect(() => {
    if (window.location.hash === '#contact-form') {
      const formElement = document.getElementById('contact-form');
      if (formElement) {
        setTimeout(() => {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-amber-400" aria-hidden="true" />,
      title: 'Address',
      content: ['2428 96th PL SE', 'Everett, WA 98208'],
      action: {
        href: 'https://www.google.com/maps/place/2428+96th+Pl+SE,+Everett,+WA+98208',
        text: 'Get Directions',
      }
    },
    {
      icon: <Phone className="h-6 w-6 text-amber-400" aria-hidden="true" />,
      title: 'Phone',
      content: ['(206) 581-7454'],
      action: {
        href: 'tel:+12065817454',
        text: 'Call Now',
        type: 'phone' as const
      }
    },
    {
      icon: <Printer className="h-6 w-6 text-amber-400" aria-hidden="true" />,
      title: 'Fax',
      content: ['(425) 249-3367'],
      action: {
        href: 'tel:+14252493367',
        text: 'Copy Fax Number',
        type: 'phone' as const
      }
    },
    {
      icon: <Mail className="h-6 w-6 text-amber-400" aria-hidden="true" />,
      title: 'Email',
      content: ['Navee@JoonheeAhana.com'],
      action: {
        href: 'mailto:Navee@JoonheeAhana.com',
        text: 'Send Email',
        type: 'email' as const
      }
    },
    {
      icon: <Clock className="h-6 w-6 text-amber-400" aria-hidden="true" />,
      title: 'Hours',
      content: [
        'Monday - Friday: 8am - 6pm',
        'Saturday: 9am - 4pm',
        'Sunday: By Appointment',
        '24/7 Care Available for Residents'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        id="hero"
        className="relative h-[70vh] flex items-center justify-center bg-green-950 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div
            className="absolute inset-0 bg-[url('/src/assets/common-area.jpg')] bg-cover bg-center"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-green-950/70 backdrop-blur-sm" />
        </motion.div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              24/7 Care Available
            </motion.span>
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Contact Us
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl leading-relaxed text-gray-100 font-light"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              We're here to answer your questions and help you make the best decision
              for your loved one. Reach out to us anytime.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Main Content */}
      <section id="contact-form" className="py-32 bg-gradient-to-b from-gray-50 to-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-5xl font-bold text-green-950">Get in Touch</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We're here to help you every step of the way
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ScrollReveal>
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <motion.h2
                  className="text-5xl font-bold mb-8 text-green-950"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  Send us a Message
                </motion.h2>
                <ContactForm />
              </div>
            </ScrollReveal>

            {/* Contact Information */}
            <div className="space-y-8">
              <ScrollReveal>
                <h2 className="text-3xl font-bold mb-8 text-green-950">
                  Get in Touch
                </h2>
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 space-y-8">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start p-6 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                      whileHover={{ y: -5 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="mt-1 mr-4">
                        <motion.div
                          className="p-4 bg-green-50 rounded-xl"
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {item.icon}
                        </motion.div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-green-950 mb-3">
                          {item.title}
                        </h3>
                        <div className="space-y-2">
                          {item.content.map((line, i) => (
                            <p key={i} className="text-gray-600 leading-relaxed text-lg">
                              {line}
                            </p>
                          ))}
                        </div>
                        {item.action && (
                          <motion.div
                            className="mt-4"
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <ContactAction
                              href={item.action.href}
                              text={item.action.text}
                              type={item.action.type || 'email'}
                            />
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Map */}
              <ScrollReveal delay={200}>
                <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                  <div className="relative overflow-hidden rounded-xl">
                    <div className="absolute inset-0 bg-gradient-to-b from-green-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />
                    <iframe
                      title="Our Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2673.1054476497743!2d-122.23772642326755!3d47.91642037119133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x549006522b879871%3A0x6bec5282c5b0db0e!2s2428%2096th%20Pl%20SE%2C%20Everett%2C%20WA%2098208!5e0!3m2!1sen!2sus!4v1704764221949!5m2!1sen!2sus"
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      className="rounded-xl"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
