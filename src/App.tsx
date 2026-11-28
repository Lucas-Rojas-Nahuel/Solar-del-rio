 

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { UnitsSection } from "./components/sections/UnitsSection";
import { AmenitiesSection } from "./components/sections/AmenitiesSection";
import { ReviewsSection } from "./components/sections/ReviewsSection";
import { LocationSection } from "./components/sections/LocationSection";
import { FloatingWhatsApp } from "./components/ui/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#1F2421]">
      <Navbar />
      <main>
        <Hero />
        <UnitsSection />
        <AmenitiesSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
