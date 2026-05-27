import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection.jsx";
import AboutSection from "../components/AboutSection.jsx";
import ExperienceSection from "../components/ExperienceSection.jsx";
import MenuSection from "../components/MenuSection.jsx";
import GallerySection from "../components/GallerySection.jsx";
import CommunitySection from "../components/CommunitySection.jsx";
import LocationSection from "../components/LocationSection.jsx";
import CTASection from "../components/CTASection.jsx";

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <MenuSection />
      <GallerySection />
      <CommunitySection />
      <LocationSection />
      <CTASection />
    </motion.main>
  );
}
