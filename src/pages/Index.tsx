import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { WavyBackgroundDemo } from "@/components/aceternity/WavyBackgroundDemo";
import { FocusCardsDemo } from "@/components/aceternity/FocusCardsDemo";
import { ScrollBasedVelocityDemo } from "@/components/aceternity/ScrollBasedVelocityDemo";
import AuthQuickLinks from "@/components/AuthQuickLinks";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <ScrollBasedVelocityDemo />
      </div>
      <Navbar />
      <main>
        <WavyBackgroundDemo />
        <HeroSection />
        <AuthQuickLinks />
        <div className="my-10">
          <FocusCardsDemo />
        </div>
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
