import { Button } from "@/components/ui/button";

const Navigation = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Monastery360</h1>
          
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('monasteries')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Monasteries
            </button>
            <button 
              onClick={() => scrollToSection('impact')}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <Button className="bg-primary hover:bg-primary/90">
              Get Early Access
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
