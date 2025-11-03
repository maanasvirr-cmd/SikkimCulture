import { BookOpen, TrendingUp, GraduationCap, Users } from "lucide-react";

const impacts = [
  {
    icon: BookOpen,
    title: "Cultural Preservation",
    description: "Digitally preserving endangered cultural assets, manuscripts, and murals for future generations while making them accessible to researchers and enthusiasts worldwide."
  },
  {
    icon: TrendingUp,
    title: "Tourism & Economy",
    description: "Boosting tourism by making monasteries more accessible and discoverable, supporting local communities through participatory archiving and sustainable tourism."
  },
  {
    icon: GraduationCap,
    title: "Education & Research",
    description: "Providing scholars, students, and spiritual seekers worldwide with unprecedented access to rare Buddhist texts, architectural details, and cultural practices."
  },
  {
    icon: Users,
    title: "Community Empowerment",
    description: "Empowering local communities through participatory archiving, creating employment opportunities, and preserving oral histories and traditional knowledge."
  }
];

const Impact = () => {
  return (
    <section id="impact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Impact
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {impacts.map((impact, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <impact.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {impact.title}
                </h3>
                <p className="text-muted-foreground">
                  {impact.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
