import DOMPurify from 'dompurify';

// Generate a random string for CSRF token
const generateRandomString = (length: number): string => {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);
  for (let i = 0; i < length; i++) {
    result += charset[values[i] % charset.length];
  }
  return result;
};

// Generate a new CSRF token
export const generateCsrfToken = () => {
  try {
    const token = generateRandomString(32);
    return { token };
  } catch (error) {
    console.error('Error generating CSRF token:', error);
    return null;
  }
};

// Sanitize user input to prevent XSS
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  try {
    return DOMPurify.sanitize(input, {
      ALLOWED_TAGS: [], // Only allow text, strip all HTML
      ALLOWED_ATTR: [] // Strip all attributes
    });
  } catch (error) {
    console.error('Error sanitizing input:', error);
    return '';
  }
};

// Rate limiting helper
const requestCounts = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 5; // 5 requests per minute

export const checkRateLimit = (identifier: string): boolean => {
  try {
    const now = Date.now();
    const userRequests = requestCounts.get(identifier);

    if (!userRequests) {
      requestCounts.set(identifier, { count: 1, timestamp: now });
      return true;
    }

    if (now - userRequests.timestamp > RATE_LIMIT_WINDOW) {
      requestCounts.set(identifier, { count: 1, timestamp: now });
      return true;
    }

    if (userRequests.count >= MAX_REQUESTS) {
      return false;
    }

    userRequests.count++;
    return true;
  } catch (error) {
    console.error('Error checking rate limit:', error);
    return false;
  }
};