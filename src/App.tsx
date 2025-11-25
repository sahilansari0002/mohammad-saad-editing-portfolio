import React, { useEffect } from "react";
import { Authenticated, Unauthenticated } from "convex/react";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import HeroSection from "./components/HeroSection";
import OverviewSection from "./components/OverviewSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ResultsSection from "./components/ResultsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PortfolioSection from "./components/PortfolioSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import ThreeBackground from "./components/ThreeBackground";

export default function App() {
  useEffect(() => {
    // Initialize GSAP ScrollTrigger
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      import("gsap").then(({ gsap }) => {
        gsap.registerPlugin(ScrollTrigger);
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-x-hidden">
      <ThreeBackground />
      <Navigation />
      
      <Authenticated>
        <div className="fixed top-4 right-4 z-50">
          <SignOutButton />
        </div>
      </Authenticated>

      <main className="relative z-10">
        <HeroSection />
        <OverviewSection />
        <AboutSection />
        <ServicesSection />
        <ResultsSection />
        <TestimonialsSection />
        <PortfolioSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      
      <Unauthenticated>
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full border border-white/20">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">
              Access Portfolio
            </h2>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>

      <Toaster />
    </div>
  );
}
