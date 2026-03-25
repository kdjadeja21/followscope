import type { Metadata } from "next";

import { LandingCtaSection } from "@/components/landing/cta-section";
import { LandingFaq } from "@/components/landing/faq";
import { LandingFeatures } from "@/components/landing/features";
import { LandingFooter } from "@/components/landing/footer";
import { LandingHero } from "@/components/landing/hero";
import { LandingHowItWorks } from "@/components/landing/how-it-works";
import { LandingNavbar } from "@/components/landing/navbar";
import { LandingScreenshots } from "@/components/landing/screenshots";
import { LandingTestimonials } from "@/components/landing/testimonials";

export const metadata: Metadata = {
  title: "FollowScope | Instagram follower insights, privately in your browser",
  description:
    "Upload your official Instagram data export and see who doesn't follow you back. No login — everything runs locally in your browser.",
};

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <LandingNavbar />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingHowItWorks />
        <LandingScreenshots />
        <LandingTestimonials />
        <LandingFaq />
        <LandingCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
