// API Configuration
// This centralizes all API endpoints for easier management

const isDev = import.meta.env.DEV;

// Backend (Node.js/Express) - Port 8080
export const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 
  (isDev ? 'http://localhost:8080' : 'https://agrotech-ai-11j3.onrender.com');

// Python API services - Port 5000
export const AGROTECH_AI_URL = import.meta.env.VITE_AGROTECH_AI_URL || 
  (isDev ? 'http://localhost:5000' : 'https://agrotech-api.onrender.com');

// Specific Python services (if running separately)
export const SUGARCANE_API_URL = isDev ? 'http://127.0.0.1:5001' : AGROTECH_AI_URL;
export const PADDY_API_URL = isDev ? 'http://127.0.0.1:5002' : 'https://agrp-tech-ai-paddy-api.onrender.com';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  auth: {
    signup: `${BACKEND_URL}/auth/signup`,
    signin: `${BACKEND_URL}/auth/signin`,
    verifyEmail: `${BACKEND_URL}/auth/verify-email`,
    resendVerification: `${BACKEND_URL}/auth/resend-verification`,
    forgotPassword: `${BACKEND_URL}/auth/forgot-password`,
    verifyOtp: `${BACKEND_URL}/auth/verify-otp`,
    resetPassword: `${BACKEND_URL}/auth/reset-password`,
  },
  
  // User
  user: {
    profile: `${BACKEND_URL}/api/user/profile`,
    update: `${BACKEND_URL}/api/user/update`,
  },
  
  // Contact & Rating
  contact: `${BACKEND_URL}/api/contactus`,
  rating: `${BACKEND_URL}/api/rating`,
  
  // Discussions
  discussions: `${BACKEND_URL}/api/discussions`,
  
  // ML Services (Python APIs)
  ml: {
    soilLabs: `${AGROTECH_AI_URL}/soil_labs`,
    eeShops: `${AGROTECH_AI_URL}/find_ee_shops`,
    diseasePredict: `${AGROTECH_AI_URL}/disease_predict`,
    cropRecommendation: `${AGROTECH_AI_URL}/crop_predict`,
    cropRotation: `${AGROTECH_AI_URL}/crop_rotation`,
    fertilizerPredict: `${AGROTECH_AI_URL}/fertilizer_predict`,
    soilQuality: `${AGROTECH_AI_URL}/soil_quality_predict`,
    chatbot: `${AGROTECH_AI_URL}/chatbot`,
    
    // Specific disease APIs
    sugarcaneDiseaseImage: `${SUGARCANE_API_URL}/submit_sugarcane`,
    paddyDisease: `${PADDY_API_URL}/submit_paddy`,
  },
  
  // Shop (AgroShop AI)
  shop: {
    products: `${BACKEND_URL}/api/shop/products`,
    cart: `${BACKEND_URL}/api/shop/cart`,
    wishlist: `${BACKEND_URL}/api/shop/wishlist`,
    orders: `${BACKEND_URL}/api/shop/orders`,
    reviews: `${BACKEND_URL}/api/shop/reviews`,
  },
  
  // Rent (AgroRent AI)
  rent: {
    products: `${BACKEND_URL}/api/rent/products`,
    cart: `${BACKEND_URL}/api/rent/cart`,
    wishlist: `${BACKEND_URL}/api/rent/wishlist`,
    rentals: `${BACKEND_URL}/api/rent/rentals`,
    orders: `${BACKEND_URL}/api/rent/orders`,
    reviews: `${BACKEND_URL}/api/rent/reviews`,
  },
};

export default API_ENDPOINTS;
