import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/reeves/Navbar";
import { HeroSection } from "@/components/reeves/HeroSection";
import { StorySection } from "@/components/reeves/StorySection";
import { ExperienceTimeline } from "@/components/reeves/ExperienceTimeline";
import { SignatureMenu } from "@/components/reeves/SignatureMenu";
import { RoyalAmbience } from "@/components/reeves/RoyalAmbience";
import { VideoSection } from "@/components/reeves/VideoSection";
import { ReviewsSection } from "@/components/reeves/ReviewsSection";
import { InfoStrip } from "@/components/reeves/InfoStrip";
import { ReservationSection } from "@/components/reeves/ReservationSection";
import { Footer } from "@/components/reeves/Footer";
import { MouseGlow } from "@/components/reeves/primitives";
import { SEO_CONFIG } from "../lib/seo-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reeves Restaurant — Royal Dining in Kakinada" },
      { name: "description", content: "Reeves Restaurant in Surya Rao Peta, Kakinada — signature biryanis, Andhra heritage, and royal hospitality. Open Everyday 11AM–4:30PM & 6:30PM–10:15PM." },
      { property: "og:title", content: "Reeves Restaurant — Royal Dining in Kakinada" },
      { property: "og:description", content: "Where great taste meets royal hospitality. Signature biryanis, Andhra, North Indian, Chinese & Continental." },
      { property: "og:image", content: "https://lovable-royale.vercel.app/fine-dining.jpg" },
      { property: "og:url", content: `${SEO_CONFIG.siteUrl}/` },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Reeves Restaurant — Royal Dining in Kakinada" },
      { name: "twitter:description", content: "Where great taste meets royal hospitality. Signature biryanis, Andhra, North Indian, Chinese & Continental." },
      { name: "twitter:image", content: "https://lovable-royale.vercel.app/fine-dining.jpg" }
    ],
    links: [
      { rel: "canonical", href: `${SEO_CONFIG.siteUrl}/` }
    ]
  }),
  component: Index,
});

function Index() {
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": SEO_CONFIG.restaurant.name,
    "image": SEO_CONFIG.restaurant.images,
    "@id": `${SEO_CONFIG.siteUrl}/#restaurant`,
    "url": SEO_CONFIG.siteUrl,
    "telephone": SEO_CONFIG.restaurant.telephone,
    "priceRange": SEO_CONFIG.restaurant.priceRange,
    "menu": SEO_CONFIG.restaurant.menuUrl,
    "servesCuisine": SEO_CONFIG.restaurant.servesCuisine,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SEO_CONFIG.restaurant.address.streetAddress,
      "addressLocality": SEO_CONFIG.restaurant.address.addressLocality,
      "addressRegion": SEO_CONFIG.restaurant.address.addressRegion,
      "postalCode": SEO_CONFIG.restaurant.address.postalCode,
      "addressCountry": SEO_CONFIG.restaurant.address.addressCountry
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": SEO_CONFIG.restaurant.geo.latitude,
      "longitude": SEO_CONFIG.restaurant.geo.longitude
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "11:00",
        "closes": "16:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "18:30",
        "closes": "22:15"
      }
    ],
    "sameAs": SEO_CONFIG.restaurant.socialLinks
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <MouseGlow />
      <Navbar />
      <HeroSection />
      <StorySection />
      <ExperienceTimeline />
      <SignatureMenu />
      <RoyalAmbience />
      <VideoSection />
      <ReviewsSection />
      <InfoStrip />
      <ReservationSection />
      <Footer />
    </main>
  );
}
