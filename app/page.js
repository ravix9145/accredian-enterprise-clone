import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import Features from "@/components/Features";
import Programs from "@/components/Programs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import LeadFormSection from "@/components/LeadFormSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Solutions />
        <Features />
        <Programs />
        <Process />
        <Testimonials />
        <FAQ />
        <CTA />
        <LeadFormSection />
      </main>
      <Footer />
    </>
  );
}
