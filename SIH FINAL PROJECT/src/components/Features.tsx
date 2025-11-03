import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Map, Archive, Headphones, Calendar } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Virtual Tours",
    description: "Immerse yourself in 360° panoramic views of monastery interiors and surroundings with narrated walkthroughs in multiple languages."
  },
  {
    icon: Map,
    title: "Interactive Map",
    description: "Discover geo-tagged monastery locations with travel routes, nearby attractions, and integration with local transport services."
  },
  {
    icon: Archive,
    title: "Digital Archives",
    description: "Access scanned manuscripts, murals, and historical documents with AI-powered search and categorization."
  },
  {
    icon: Headphones,
    title: "Smart Audio Guide",
    description: "Experience location-based audio guides using Bluetooth beacons or GPS, available offline for remote areas."
  },
  {
    icon: Calendar,
    title: "Cultural Calendar",
    description: "Stay updated with events, festivals, and rituals schedule with booking and participation options for tourists."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Platform Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technology meets ancient wisdom to preserve and share Sikkim's monastery heritage
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
