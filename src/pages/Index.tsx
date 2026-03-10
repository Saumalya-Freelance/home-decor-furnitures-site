import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ProductCarousel from "@/components/home/ProductCarousel";
import CategoriesGrid from "@/components/home/CategoriesGrid";
import FeaturedSpotlight from "@/components/home/FeaturedSpotlight";
import LookbookGallery from "@/components/home/LookbookGallery";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

const Index = () => (
  <main className="bg-background">
    <Navbar />
    <HeroSection />
    <ProductCarousel />
    <CategoriesGrid />
    <FeaturedSpotlight />
    <LookbookGallery />
    <Testimonials />
    <Newsletter />
    <Footer />
  </main>
);

export default Index;
