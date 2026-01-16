import outdoorFront from '../assets/Outdoor - Front.webp';
import livingRoom from '../assets/Living room.webp';
import garden from '../assets/garden.webp';
import bedroom from '../assets/Bedroom 1.webp';
// Use the same image but with a note that it's intentional to avoid confusion
import entry from '../assets/Outdoor - Front.webp'; // Intentionally reusing the front image

interface ImageConfig {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const CACHE_NAME = 'joonhee-image-cache-v2';
const PRELOADED_IMAGES = new Set<string>();

// Function to programmatically preload an image with improved handling
export function preloadImage(src: string, priority: 'high' | 'low' | 'auto' = 'auto'): void {
  if (typeof window === 'undefined') return;
  
  // Skip if already preloaded
  if (PRELOADED_IMAGES.has(src)) return;
  
  // Check if this image is already preloaded in the DOM
  const existingPreload = document.querySelector(`link[rel="preload"][href="${src}"]`);
  if (existingPreload) {
    PRELOADED_IMAGES.add(src);
    return;
  }
  
  // Create preload link
  const preloadLink = document.createElement('link');
  preloadLink.rel = 'preload';
  preloadLink.href = src;
  preloadLink.as = 'image';
  
  // Set the image type based on file extension
  if (src.endsWith('.webp')) {
    preloadLink.type = 'image/webp';
  } else if (src.endsWith('.png')) {
    preloadLink.type = 'image/png';
  } else if (src.endsWith('.jpg') || src.endsWith('.jpeg')) {
    preloadLink.type = 'image/jpeg';
  }
  
  // Set fetchpriority attribute
  if (priority !== 'auto') {
    preloadLink.setAttribute('fetchpriority', priority);
  }
  
  // Add to DOM
  document.head.appendChild(preloadLink);
  
  // Mark as preloaded
  PRELOADED_IMAGES.add(src);
  
  // For high priority images, also start caching
  if (priority === 'high') {
    cacheImage(src).catch(err => console.warn('Failed to cache high priority image:', err));
  }
}

// Batch preload multiple images with lower priority
export function preloadImages(sources: string[]): void {
  if (typeof window === 'undefined') return;
  
  // Use requestIdleCallback if available, otherwise setTimeout
  const scheduleTask = window.requestIdleCallback ||
    ((cb) => setTimeout(cb, 1));
  
  scheduleTask(() => {
    sources.forEach((src, index) => {
      // Stagger preloads to avoid network congestion
      setTimeout(() => {
        preloadImage(src, 'low');
      }, index * 100);
    });
  });
}

// Function to cache an image with improved caching strategy
async function cacheImage(url: string): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  
  try {
    const cache = await caches.open(CACHE_NAME);
    
    // Check if already cached and not expired
    const existingResponse = await cache.match(url);
    if (existingResponse) {
      // Check cache age
      const cacheDate = existingResponse.headers.get('x-cache-date');
      if (cacheDate) {
        const cacheTime = new Date(cacheDate).getTime();
        const now = Date.now();
        // If cache is less than 7 days old, don't refetch
        if (now - cacheTime < 7 * 24 * 60 * 60 * 1000) {
          return;
        }
      }
    }
    
    // Fetch with cache-control headers
    const response = await fetch(url, {
      headers: {
        'Cache-Control': 'max-age=31536000',
      },
    });
    
    // Create a new response with added cache date header
    const clonedResponse = response.clone();
    const headers = new Headers(clonedResponse.headers);
    headers.append('x-cache-date', new Date().toISOString());
    
    const cachedResponse = new Response(await clonedResponse.blob(), {
      status: clonedResponse.status,
      statusText: clonedResponse.statusText,
      headers: headers
    });
    
    await cache.put(url, cachedResponse);
  } catch (error) {
    console.warn('Failed to cache image:', error);
  }
}

// Function to get image from cache or network with improved error handling
async function getImage(url: string): Promise<string> {
  if (typeof window === 'undefined' || !('caches' in window)) return url;

  try {
    const cache = await caches.open(CACHE_NAME);
    let response = await cache.match(url);
    
    if (!response) {
      // If not in cache, fetch and cache it
      await cacheImage(url);
      response = await cache.match(url);
    }
    
    if (response) {
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    }
  } catch (error) {
    console.warn('Failed to retrieve image from cache:', error);
  }
  
  return url;
}

// Optimized image retrieval with better error handling
export const optimizeImage = async (image: ImageConfig | string): Promise<string> => {
  try {
    const imageUrl = typeof image === 'string' ? image : image.src;
    return await getImage(imageUrl);
  } catch (error) {
    console.error('Image optimization failed:', error);
    // Return original image URL as fallback
    return typeof image === 'string' ? image : image.src;
  }
};

// Preload critical images on page load
export function preloadCriticalImages(): void {
  if (typeof window === 'undefined') return;
  
  // Preload hero image with high priority
  preloadImage(outdoorFront, 'high');
  
  // Preload other important images with lower priority
  window.addEventListener('load', () => {
    preloadImages([
      livingRoom,
      bedroom,
      garden
    ]);
  });
}

export const images = {
  outdoorFront: {
    src: outdoorFront,
    alt: 'Outdoor front view of Joonhee Ahana Senior Living',
    width: 1920,
    height: 1080,
  },
  livingRoom: {
    src: livingRoom,
    alt: 'Common area for residents',
    width: 1920,
    height: 1080,
  },
  garden: {
    src: garden,
    alt: 'Beautiful garden area',
    width: 1920,
    height: 1080,
  },
  bedroom: {
    src: bedroom,
    alt: 'Private resident room',
    width: 1920,
    height: 1080,
  },
  entry: {
    src: entry,
    alt: 'Entry area of Joonhee Ahana Senior Living',
    width: 1920,
    height: 1080,
  },
};