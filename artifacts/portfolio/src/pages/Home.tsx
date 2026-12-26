import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Skills } from "@/components/sections/Skills";
import { TechLogos } from "@/components/sections/TechLogos";
import { Projects } from "@/components/sections/Projects";
import { OddslynFeatured } from "@/components/sections/OddslynFeatured";
import { HowIWork } from "@/components/sections/HowIWork";
import { WaysToWork } from "@/components/sections/WaysToWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { CareerAdvisor } from "@/components/sections/CareerAdvisor";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white overflow-hidden selection:bg-primary selection:text-primary-foreground">
      <Header />
      <Hero />
      <Journey />
      <Skills />
      <TechLogos />
      <OddslynFeatured />
      <Projects />
      <HowIWork />
      <WaysToWork />
      <Testimonials />
      <CareerAdvisor />
      <Footer />
    </div>
  );
}
