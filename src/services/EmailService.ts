import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_CONFIRMATION_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID;

if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_CONFIRMATION_TEMPLATE_ID) {
  throw new Error('Missing required EmailJS environment variables');
}

// Initialize EmailJS with public key
emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY
});

interface EmailParams {
  name: string;
  email: string;
  phone: string;
  bestTime: string;
  message: string;
  attachments?: string[];
  csrfToken: string;
}

export const sendContactEmail = async (params: EmailParams) => {
  const templateParams = {
    to_name: 'Joonhee ahana Care Home',
    from_name: params.name,
    reply_to: params.email,
    phone_number: params.phone,
    best_time: params.bestTime || 'Not specified',
    message: params.message,
    attachments: params.attachments || [],
    csrf_token: params.csrfToken,
  };

  try {
    // Send the main contact email
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );
    
    if (response.status !== 200) {
      throw new Error(`Email service returned status ${response.status}`);
    }

    console.log('Contact email sent successfully:', response);

    // Send the confirmation email
    try {
      const confirmationResponse = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CONFIRMATION_TEMPLATE_ID,
        {
          to_name: params.name,
          to_email: params.email,
          from_name: 'Joonhee ahana Care Home',
          confirmation_message: 'Thank you for contacting us. We will get back to you soon.'
        }
      );
      
      if (confirmationResponse.status !== 200) {
        console.error('Confirmation email failed with status:', confirmationResponse.status);
        // Don't throw here as the main email was sent successfully
      } else {
        console.log('Confirmation email sent successfully');
      }
    } catch (confirmError) {
      console.error('Failed to send confirmation email:', confirmError);
      // Don't throw here as the main email was sent successfully
    }

    return response;
  } catch (error) {
    console.error('Failed to send contact email:', error);
    
    // Provide more specific error messages
    if (error instanceof Error) {
      if (error.message.includes('Network Error')) {
        throw new Error('Unable to connect to email service. Please check your internet connection and try again.');
      } else if (error.message.includes('timeout')) {
        throw new Error('The request timed out. Please try again.');
      } else if (error.message.includes('rate limit')) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      }
    }
    
    // Generic error for other cases
    throw new Error('Failed to send email. Please try again later.');
  }
};