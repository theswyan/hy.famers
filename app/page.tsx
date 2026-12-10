import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PopularGuides from "@/components/PopularGuides";
import WhyHYFarmers from "@/components/WhyHYFarmers";
import GardeningJourney from "@/components/GardeningJourney";
import Testimonials from "@/components/Testimonials";
import FooterLandscape from "@/components/FooterLandscape";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <Hero />
      <PopularGuides />
      <WhyHYFarmers />
      <GardeningJourney />
      <Testimonials />
      <FooterLandscape />
      <Footer />
    </main>
  );
}
