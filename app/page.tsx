import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AIAnalyzer from "@/components/AIAnalyzer";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import Categories from "@/components/Categories";
import FeaturedWorkers from "@/components/FeaturedWorkers";
import CTA from "@/components/CTA";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import WorkerList from "@/components/WorkerList";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <SearchBar />
      <FilterBar />
      <WorkerList />
      <Stats />
      <AIAnalyzer />
      <Categories />
      <Services />
      <FeaturedWorkers />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}