import { Header } from "@/components/sections/Header";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen text-[#0D0F17] overflow-x-hidden">
      <Header />
      <div className="pt-16">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
