import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Monasteries from "@/components/Monasteries";
import Impact from "@/components/Impact";
import Newsletter from "@/components/Newsletter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Monasteries />
      <Impact />
      <Newsletter />
    </div>
  );
};

export default Index;
