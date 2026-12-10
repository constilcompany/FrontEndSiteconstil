import { useEffect, lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesCards from "@/components/FeaturesCards";
import { faqs, testimonialsData, tryItContent } from "@/lib/dummydata/homeContent";
import { breadcrumbSchema, faqSchema, organizationSchema } from "@/lib/schema/homeSchema";

// Dynamically import below-the-fold sections so the initial mobile JS payload is minimal
const AboutSection = lazy(() => import("@/components/AboutSection"));
const BlueprintIntelligence = lazy(() => import("@/components/BlueprintIntelligence"));
const FeatureShowcase = lazy(() => import("@/components/FeatureShowcase"));
const TryIt = lazy(() => import("@/components/TryIt"));
const WhatWeOffer = lazy(() => import("@/components/WhatWeOffer"));
const WhyChooseUs = lazy(() => import("@/components/WhyChooseUs"));
const OurProcess = lazy(() => import("@/components/OurProcess"));
const IncreasePrecision = lazy(() => import("@/components/IncreasePrecision"));
const PricingSection = lazy(() => import("@/components/PricingSection"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const ContactForm = lazy(() => import("@/components/ContactForm"));
const FAQSection = lazy(() => import("@/components/FAQSection"));
const Footer = lazy(() => import("@/components/Footer"));

const SectionFallback = () => <div className="min-h-[320px]" aria-hidden="true" />;

const Index = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const timer = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      return () => clearTimeout(timer);
    }
  }, [hash]);

  return (
    <main className="bg-background min-h-screen scroll-smooth">
      <Helmet>
        <title>AI Construction Estimating Software for Smart Costing</title>
        <meta name="description" content="Improve efficiency with AI construction estimating software. Generate fast, reliable estimates and optimize project costs." />
        <link rel="canonical" href="https://constil.com/" />

        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <Navbar />
      <HeroSection />
      <FeaturesCards />

      <Suspense fallback={<SectionFallback />}>
        <AboutSection />
        <BlueprintIntelligence />
        <FeatureShowcase />
        <TryIt tryItContent={tryItContent} />
        <WhatWeOffer />
        <WhyChooseUs />
        <OurProcess />
        <IncreasePrecision />
        <PricingSection />
        <Testimonials {...testimonialsData} />
        <TryIt tryItContent={tryItContent} />
        <ContactForm />
        <FAQSection faqs={faqs} />
        <Footer />
      </Suspense>
    </main>
  );
};

export default Index;
