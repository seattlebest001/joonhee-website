import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { sendContactEmail } from '../../services/EmailService';
import { generateCsrfToken, sanitizeInput, checkRateLimit } from '../../utils/security';

interface FormData {
  name: string;
  email: string;
  phone?: string;
  bestTime?: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

interface ContactFormProps {
  simplified?: boolean;
  className?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ simplified = false, className = '' }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    bestTime: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [csrfToken, setCsrfToken] = useState<string | null>(null);

  useEffect(() => {
    // Generate CSRF token when component mounts
    const token = generateCsrfToken()?.token;
    if (token) {
      setCsrfToken(token);
    }
  }, []);

  const validateForm = () => {
    const errors: FormErrors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Please enter your name';
    }
    
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      errors.email = 'Please enter your email address';
    } else if (!emailRegex.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!simplified) {
      const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
      if (!formData.phone?.trim()) {
        errors.phone = 'Please enter your phone number';
      } else if (!phoneRegex.test(formData.phone)) {
        errors.phone = 'Please enter a valid phone number (e.g., 206-581-7454)';
      }
    }
    
    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) {
      errors.message = 'Please enter your message';
    } else if (trimmedMessage.length < 10) {
      errors.message = 'Please provide more details in your message';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const formatPhoneNumber = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phone;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!csrfToken) {
      setFormErrors(prev => ({
        ...prev,
        submit: 'Security token missing. Please refresh the page.'
      }));
      return;
    }

    // Check rate limiting using email as identifier
    if (!checkRateLimit(formData.email)) {
      setFormErrors(prev => ({
        ...prev,
        submit: 'Too many requests. Please try again in a minute.'
      }));
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Sanitize all inputs before sending
      await sendContactEmail({
        name: sanitizeInput(formData.name.trim()),
        email: sanitizeInput(formData.email.trim()),
        phone: simplified ? '' : sanitizeInput(formatPhoneNumber(formData.phone || '')),
        bestTime: simplified ? '' : sanitizeInput(formData.bestTime || 'Not specified'),
        message: sanitizeInput(formData.message.trim()),
        csrfToken,
      });

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        bestTime: '',
        message: '',
      });
      // Generate new CSRF token after successful submission
      const newToken = generateCsrfToken()?.token;
      if (newToken) {
        setCsrfToken(newToken);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      
      if (error instanceof Error) {
        setFormErrors(prev => ({
          ...prev,
          submit: error.message
        }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    if (name === 'phone') {
      const digits = value.replace(/\D/g, '');
      if (/^\d{10}$/.test(digits)) {
        const formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
        setFormData(prev => ({
          ...prev,
          [name]: formatted
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: value
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={`space-y-6 ${className}`}
      noValidate
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: submitStatus ? 1 : 0,
          height: submitStatus ? 'auto' : 0,
          marginBottom: submitStatus ? '1.5rem' : 0
        }}
        transition={{ duration: 0.3 }}
      >
        {submitStatus && (
          <div
            className={`
              p-4 rounded-lg border
              ${submitStatus === 'success'
                ? 'bg-green-50 text-green-700 border-green-200'
                : 'bg-red-50 text-red-700 border-red-200'
              }
              shadow-sm
            `}
            role="alert"
          >
            <div className="flex items-center gap-2">
              {submitStatus === 'success' ? (
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className="font-medium">
                {submitStatus === 'success'
                  ? 'Thank you! We\'ll get back to you soon.'
                  : formErrors.submit || 'Failed to send message. Please try again later.'}
              </span>
            </div>
          </div>
        )}
      </motion.div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          className={`
            w-full px-4 py-3 rounded-lg border
            ${formErrors.name
              ? 'border-red-300 bg-red-50'
              : formData.name
                ? 'border-green-300 bg-green-50'
                : 'border-gray-300'
            }
            focus:ring-2 focus:ring-green-500 focus:border-transparent
            transition-colors duration-200
            hover:border-green-400
            disabled:bg-gray-100 disabled:cursor-not-allowed
          `}
          disabled={isSubmitting}
        />
        {formErrors.name && (
          <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          className={`
            w-full px-4 py-3 rounded-lg border
            ${formErrors.email
              ? 'border-red-300 bg-red-50'
              : formData.email
                ? 'border-green-300 bg-green-50'
                : 'border-gray-300'
            }
            focus:ring-2 focus:ring-green-500 focus:border-transparent
            transition-colors duration-200
            hover:border-green-400
            disabled:bg-gray-100 disabled:cursor-not-allowed
          `}
          disabled={isSubmitting}
        />
        {formErrors.email && (
          <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
        )}
      </div>

      {!simplified && (
        <>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              className={`w-full px-4 py-3 rounded-lg border ${
                formErrors.phone ? 'border-red-300' : 'border-gray-300'
              } focus:ring-2 focus:ring-green-500 focus:border-transparent`}
            />
            {formErrors.phone && (
              <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="bestTime" className="block text-sm font-medium text-gray-700 mb-1">
              Best Time to Contact
            </label>
            <select
              id="bestTime"
              name="bestTime"
              value={formData.bestTime}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select a time</option>
              <option value="morning">Morning (8AM - 12PM)</option>
              <option value="afternoon">Afternoon (12PM - 4PM)</option>
              <option value="evening">Evening (4PM - 6PM)</option>
            </select>
          </div>
        </>
      )}

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          autoComplete="off"
          className={`
            w-full px-4 py-3 rounded-lg border
            ${formErrors.message
              ? 'border-red-300 bg-red-50'
              : formData.message
                ? 'border-green-300 bg-green-50'
                : 'border-gray-300'
            }
            focus:ring-2 focus:ring-green-500 focus:border-transparent
            transition-colors duration-200
            hover:border-green-400
            disabled:bg-gray-100 disabled:cursor-not-allowed
            resize-y min-h-[120px]
          `}
          disabled={isSubmitting}
        />
        {formErrors.message && (
          <p className="mt-1 text-sm text-red-600">{formErrors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`
          w-full px-8 py-4 text-lg font-medium rounded-lg
          min-h-[60px] min-w-[160px]
          ${simplified
            ? 'text-green-950 bg-amber-400 hover:bg-amber-300 active:bg-amber-500'
            : 'text-white bg-gradient-to-r from-green-950 via-green-900 to-green-950 hover:shadow-xl hover:shadow-green-900/30 hover:scale-[1.02] active:scale-[0.98]'
          }
          transition-all duration-300
          flex items-center justify-center gap-2
          ${isSubmitting ? 'opacity-75 cursor-not-allowed animate-pulse' : ''}
          focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            simplified ? 'focus:ring-amber-400' : 'focus:ring-green-900'
          }
        `}
      >
        <motion.div
          className="flex items-center justify-center gap-2"
          animate={{
            opacity: 1,
            scale: isSubmitting ? 0.95 : 1
          }}
          transition={{ duration: 0.2 }}
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <ChevronRight className="h-5 w-5" />
              </motion.div>
            </>
          )}
        </motion.div>
      </button>
      
      {/* Hidden CSRF token */}
      <input type="hidden" name="csrf" value={csrfToken || ''} />
    </motion.form>
  );
};