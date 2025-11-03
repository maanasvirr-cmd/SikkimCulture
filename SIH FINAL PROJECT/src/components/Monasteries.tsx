import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar } from "lucide-react";
import monastery1 from "@/assets/monastery-1.jpg";
import monastery2 from "@/assets/monastery-2.jpg";
import monastery3 from "@/assets/monastery-3.jpg";

const monasteries = [
  {
    image: monastery1,
    title: "Rumtek Monastery",
    location: "Gangtok, East Sikkim",
    founded: "1740",
    description: "One of the largest monasteries in Sikkim, known for its golden stupa and rare Buddhist teachings."
  },
  {
    image: monastery2,
    title: "Pemayangtse Monastery",
    location: "Pelling, West Sikkim",
    founded: "1705",
    description: "A three-story monastery featuring ancient murals and a seven-tiered painted wooden sculpture."
  },
  {
    image: monastery3,
    title: "Tashiding Monastery",
    location: "Tashiding, West Sikkim",
    founded: "1641",
    description: "Sacred monastery believed to be blessed by Guru Padmasambhava, offering panoramic Himalayan views."
  }
];

const Monasteries = () => {
  return (
    <section id="monasteries" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Featured Monasteries
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover some of Sikkim's most sacred and historically significant monasteries
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {monasteries.map((monastery, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 overflow-hidden">
                <img 
                  src={monastery.image} 
                  alt={monastery.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{monastery.title}</CardTitle>
                <div className="flex items-center text-muted-foreground gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {monastery.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Founded: {monastery.founded}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  {monastery.description}
                </CardDescription>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Explore Virtually
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Monasteries;
