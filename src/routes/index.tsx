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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reeves Royale — Royal Dining in Kakinada" },
      { name: "description", content: "Reeves Royale Restaurant in Surya Rao Peta, Kakinada — signature biryanis, Andhra heritage, and royal hospitality, open daily 11AM–11PM." },
      { property: "og:title", content: "Reeves Royale — Royal Dining in Kakinada" },
      { property: "og:description", content: "Where great taste meets royal hospitality. Signature biryanis, Andhra, North Indian, Chinese & Continental." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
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
