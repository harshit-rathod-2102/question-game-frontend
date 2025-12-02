/**
 * Get the full URL for an image path from the backend
 * @param path - The image path (e.g., /uploads/profiles/image.jpg)
 * @returns Full URL to the image
 */
export const getImageUrl = (path?: string): string | undefined => {
  if (!path) return undefined;
  
  // If it's already a full URL, return as is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  // Get backend URL from env or use default
  const backendUrl = import.meta.env.VITE_PUBLIC_API_AXIOS_BASE_URL || 'http://localhost:3000';
  
  // Remove trailing slash from backend URL and leading slash from path
  const baseUrl = backendUrl.replace(/\/$/, '');
  const imagePath = path.startsWith('/') ? path : `/${path}`;
  
  return `${baseUrl}${imagePath}`;
};

