// Centralized configuration for SEO, Analytics, and Structured Data
// Replace G-XXXXXXXXXX and GTM-XXXXXXX with actual production IDs in this file or via environment variables.

export const SEO_CONFIG = {
  siteUrl: (typeof process !== 'undefined' && process.env.VITE_SITE_URL) || 'https://reevesrrestaurant.vercel.app',
  gaMeasurementId: (typeof process !== 'undefined' && process.env.VITE_GA_MEASUREMENT_ID) || 'G-XXXXXXXXXX',
  gtmContainerId: (typeof process !== 'undefined' && process.env.VITE_GTM_CONTAINER_ID) || 'GTM-XXXXXXX',
  
  // Restaurant Structured Data Details
  restaurant: {
    name: "Reeves Restaurant",
    telephone: "+91 91603 45681",
    telLink: "tel:+919160345681",
    servesCuisine: "Andhra, Biryani, North Indian, Chinese, Continental",
    priceRange: "$$", // Moderate pricing
    logo: "https://lovable-royale.vercel.app/logo-preloader.gif",
    images: [
      "https://lovable-royale.vercel.app/fine-dining.jpg",
      "https://lovable-royale.vercel.app/family-celebrations.jpg",
      "https://lovable-royale.vercel.app/private-gatherings.jpg"
    ],
    address: {
      streetAddress: "Surya Rao Peta",
      addressLocality: "Kakinada",
      addressRegion: "Andhra Pradesh",
      postalCode: "533001",
      addressCountry: "IN"
    },
    geo: {
      latitude: "16.9604",
      longitude: "82.2384"
    },
    openingHours: [
      "Mo-Su 11:00-16:30",
      "Mo-Su 18:30-22:15"
    ],
    openingHoursDisplay: "Everyday: 11:00 AM - 4:30 PM, 6:30 PM - 10:15 PM",
    menuUrl: "https://lovable-royale.vercel.app/#menu",
    socialLinks: [
      "https://www.zomato.com/kakinada/reeves-kakinada-locality/order",
      "https://maps.app.goo.gl/pjQhkKFwYWSBMzdv8"
    ]
  }
};
