import React, { useState, useCallback } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle, Heart, DollarSign, Calendar, Phone, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollReveal } from '../components/shared/ScrollReveal';

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  questions: FAQItem[];
}

interface FAQData {
  [key: string]: FAQCategory;
}

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCategory, setOpenCategory] = useState('general');

  const faqs: FAQData = {
    general: {
      title: 'General Questions',
      icon: <HelpCircle className="h-6 w-6 text-amber-400" />,
      description: 'Basic information about our adult family home and services',
      questions: [
        {
          q: 'What is an Adult Family Home (AFH)?',
          a: 'An Adult Family Home is a residential home licensed to provide care for up to 6 residents. We offer personalized care in a home-like setting, including room, board, laundry, necessary supervision, and assistance with activities of daily living.',
        },
        {
          q: 'How does an AFH differ from other senior living options?',
          a: 'Adult Family Homes provide more personalized care than larger facilities, with a higher staff-to-resident ratio. Unlike assisted living facilities or nursing homes, AFHs offer a more intimate, family-like environment in a residential setting.',
        },
        {
          q: 'How many residents can live in an Adult Family Home?',
          a: 'Washington State regulations allow up to 6 residents in an Adult Family Home. The exact number may vary based on the home\'s license and capacity to provide appropriate care.',
        },
      ],
    },
    services: {
      title: 'Services & Care',
      icon: <Heart className="h-6 w-6 text-amber-400" />,
      description: 'Details about our care services and accommodations',
      questions: [
        {
          q: 'What services are typically provided?',
          a: 'We provide comprehensive care including:\n24/7 supervision\nAssistance with daily activities (bathing, dressing, grooming)\nMedication management\nMeal preparation and special diet accommodation\nHousekeeping and laundry services\nSocial activities and engagement\nTransportation coordination\nHealth monitoring',
        },
        {
          q: 'What levels of care do you provide?',
          a: 'We provide various levels of care including:\nBasic personal care\nMedication assistance\nDementia care\nMental health care\nDevelopmental disability care\nEnd-of-life care\nOur services are tailored to meet each resident\'s specific needs.',
        },
        {
          q: 'Can you accommodate special diets?',
          a: 'Yes, we accommodate various dietary requirements including diabetic diets, low-sodium diets, texture-modified diets, cultural dietary preferences, and other medical or personal dietary restrictions.',
        },
      ],
    },
    admissions: {
      title: 'Admissions & Costs',
      icon: <DollarSign className="h-6 w-6 text-amber-400" />,
      description: 'Information about the admission process and payment options',
      questions: [
        {
          q: 'How much does it cost?',
          a: 'The cost of care at Joonhee Ahana is based on several factors, including your care needs, room choice, and any additional services that you need or wish to receive.\nThe cost for care includes:\nRoom and board\nAll utilities and housekeeping\nLaundry services\nRecreational activities\nHealth maintenance program\nAll personal care services you require as outlined in your individualized care plan\nThe exact rate is determined upon completion of a needs assessment and varies between $247 and $470 per day.',
        },
        {
          q: 'What payment options are available?',
          a: 'We accept various payment options including private pay, long-term care insurance, Medicare (if eligible), Veterans benefits, or a combination of payment sources. Our Medicare-accepted adult family home makes quality care more accessible. Our team can help you understand the options available to you.',
        },
        {
          q: 'Is Medicare accepted at your adult family home?',
          a: 'Yes, Joonhee Ahana is a Medicare-accepted adult family home in Everett, WA. We work with Medicare to help cover eligible services for our residents. Our team can help you understand what services may be covered under Medicare and assist with the necessary paperwork.',
        },
        {
          q: 'What circumstances might require a resident to move out?',
          a: 'Circumstances may include care needs exceeding the home\'s license, behavioral issues affecting other residents, non-payment of fees, violation of house rules, or medical conditions requiring a higher level of care.',
        },
      ],
    },
    daily: {
      title: 'Daily Life',
      icon: <Calendar className="h-6 w-6 text-amber-400" />,
      description: 'Learn about daily activities and resident life',
      questions: [
        {
          q: 'What activities are typically offered?',
          a: 'We offer a variety of activities including:\nGroup social activities\nIndividual hobbies and interests\nExercise programs\nCultural celebrations\nHoliday events\nFamily gatherings\nCommunity outings\nAll activities are tailored to residents\' interests and abilities.',
        },
        {
          q: 'What is the typical visitation policy?',
          a: 'Family members and friends are welcome to visit. We have flexible visiting hours but may request advance notice for meal planning or late-night visits.',
        },
        {
          q: 'Can residents leave the facility for outings?',
          a: 'Yes, residents can typically participate in family outings, medical appointments, social activities, community events, and religious services.',
        },
      ],
    },
    medical: {
      title: 'Medical Care',
      icon: <Heart className="h-6 w-6 text-amber-400" />,
      description: 'Information about medical care and support',
      questions: [
        {
          q: 'How is medication managed in your senior home?',
          a: 'Our medication management senior home services include:\nMedication reminders\nAssistance with administration\nCoordination with pharmacies\nMedication storage and documentation\nCommunication with healthcare providers\nRegular medication reviews\nProper documentation of all medications',
        },
        {
          q: 'What happens if a resident needs medical attention?',
          a: 'We monitor health conditions, coordinate with healthcare providers, arrange transportation to appointments, call emergency services when needed, and maintain communication with family members. Our 24-hour elder care in Everett ensures that medical needs are addressed promptly at any time of day or night.',
        },
        {
          q: 'How is end-of-life care handled?',
          a: 'We provide end-of-life care including coordination with hospice services, pain management, emotional support, family accommodation, and dignity and comfort measures. Our long-term care facility in Everett, Washington is equipped to provide compassionate care through all stages of life.',
        },
        {
          q: 'What specialized care do you provide for residents with memory issues?',
          a: 'Our memory care services in Everett include specialized staff training, secure environments, personalized care plans, memory-enhancing activities, and family support programs. We understand the unique challenges faced by individuals with Alzheimer\'s and dementia and provide appropriate care to maintain dignity and quality of life.',
        },
      ],
    },
    facility: {
      title: 'Our Facility',
      icon: <Home className="h-6 w-6 text-amber-400" />,
      description: 'Information about our small senior care facility in Everett',
      questions: [
        {
          q: 'What makes your small senior care facility in Everett different from larger facilities?',
          a: 'As a small senior care facility in Everett, we offer a more personalized and intimate care experience. Our smaller size allows us to provide more individualized attention, create stronger relationships between staff and residents, maintain a true home-like environment, and offer more flexible routines tailored to each resident\'s preferences. Many families prefer our small setting in Snohomish County because it feels more like home than an institution.',
        },
        {
          q: 'Where is your senior care home located in Snohomish County?',
          a: 'Our senior care home is conveniently located in Everett, Snohomish County at 2428 96th PL SE, Everett, WA 98208. We\'re situated in a peaceful residential neighborhood that provides a quiet, home-like atmosphere while still being close to medical facilities, shopping centers, and community resources. Our location in Snohomish County makes us accessible to families throughout the area.',
        },
        {
          q: 'What amenities are available at your premium senior living facility in Everett?',
          a: 'Our premium senior living facility in Everett offers a range of amenities including private and semi-private rooms, home-cooked meals prepared on-site, comfortable common areas for socializing, a secure garden and outdoor space, entertainment options including TV and music, regular activities and events, transportation services for appointments, and 24-hour professional care. We\'ve created an environment that balances comfort, safety, and engagement.',
        },
      ],
    },
    regulations: {
      title: 'Licensing & Regulations',
      icon: <HelpCircle className="h-6 w-6 text-amber-400" />,
      description: 'Information about licensing and regulatory compliance',
      questions: [
        {
          q: 'Are Adult Family Homes licensed in Washington State?',
          a: 'Yes, all Adult Family Homes must be licensed by the Washington State Department of Social and Health Services (DSHS). The license must be prominently displayed in the home.',
        },
        {
          q: 'Who monitors Adult Family Homes?',
          a: 'The DSHS licenses and monitors all adult family homes in Washington state. They conduct regular inspections, investigate complaints, and ensure compliance with state regulations. Additionally, case managers and advocacy groups may visit to monitor and advocate for residents\' rights.',
        },
        {
          q: 'What training is required for AFH caregivers?',
          a: 'Caregivers must complete state-mandated training, including basic training (75 hours), specialty training for specific resident needs, continuing education (12 hours annually), first aid and CPR certification, and background checks and screening.',
        },
      ],
    },
  };

  const debounce = <T extends (...args: any[]) => void>(func: T, wait: number) => {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  };

  const handleSearch = useCallback(
    debounce((value: string) => setSearchTerm(value), 300),
    []
  );

  const filterQuestions = (questions: FAQData): FAQData => {
    if (!searchTerm) return questions;
    return Object.entries(questions).reduce((acc: FAQData, [category, data]) => {
      const filteredQuestions = data.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.a.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filteredQuestions.length > 0) {
        acc[category] = {
          ...data,
          questions: filteredQuestions,
        };
      }
      return acc;
    }, {});
  };

  const filteredFaqs = filterQuestions(faqs);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* FAQ Hero with Parallax Effect */}
      <motion.section
        id="hero"
        className="relative h-[70vh] flex items-center justify-center bg-green-950 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-green-950 to-green-900"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f0fdf4,_transparent_70%)] opacity-10" />
        </motion.div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center space-y-8"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              How Can We Help?
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-100 max-w-2xl mx-auto mb-12 font-light"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Find answers to common questions about our care services and facilities.
            </motion.p>

            {/* Search */}
            <motion.div
              className="max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search questions..."
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 text-lg rounded-full border-2 border-amber-400/30 bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  aria-label="Search frequently asked questions"
                />
                <Search className="absolute left-4 top-4 h-6 w-6 text-amber-400" aria-hidden="true" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f0fdf4,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* FAQ Categories */}
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-green-950 mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-600">Find detailed answers to your questions about our care services</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(filteredFaqs).map(([category, data], index) => (
              <ScrollReveal key={category} delay={index * 0.1}>
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                    <button
                      onClick={() => setOpenCategory(openCategory === category ? '' : category)}
                      className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
                      aria-expanded={openCategory === category}
                      aria-controls={`faq-${category}`}
                      id={`${category}-title`}
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <div className="transform transition-transform duration-300 group-hover:scale-110">
                          {data.icon}
                        </div>
                        <h2 className="text-xl font-bold text-green-950">{data.title}</h2>
                      </div>
                      <p className="text-gray-600 mb-4">{data.description}</p>
                      <div className="flex items-center text-amber-500 font-medium">
                        {openCategory === category ? 'Show less' : 'Show more'}
                        <span className="ml-2">
                          {openCategory === category ? (
                            <ChevronUp className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-5 w-5" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                    </button>

                    <AnimatePresence>
                      {openCategory === category && (
                        <motion.div
                          id={`faq-${category}`}
                          role="region"
                          aria-labelledby={`${category}-title`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-gray-100"
                        >
                          {data.questions.map((item, index) => (
                            <motion.div
                              key={index}
                              className="p-6 border-b border-gray-100 last:border-b-0"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <h3 className="text-lg font-semibold mb-3 text-green-950">
                                {item.q}
                              </h3>
                              <p className="text-gray-600 leading-relaxed">{item.a}</p>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Contact CTA */}
          <ScrollReveal>
            <motion.div 
              className="mt-16 text-center bg-gradient-to-r from-green-950 to-green-900 rounded-2xl p-12"
              whileHover={{ y: -5 }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
              <p className="text-gray-200 mb-8 text-lg">
                Our team is here to provide the answers you need. You can also <Link to="/" className="text-amber-400 hover:text-amber-300 underline">visit our homepage</Link> to learn more about our services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 text-green-950 px-8 py-4 rounded-full font-medium hover:bg-amber-300 transition-all duration-300 hover:scale-105"
                >
                  <Phone className="h-5 w-5" />
                  Contact Us
                </Link>
                <a
                  href="tel:+12065817454"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105"
                >
                  Call Now
                  <ChevronDown className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default FAQ;