import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Grid2X2, Bird, Grip, Goal, Fence } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Home,
      title: "Balcony Bird Net",
      description: "Strongest netting for pigeon problem. Safe for children & pets with high-quality HDPE nets.",
    },
    {
      icon: Grid2X2,
      title: "Window Safety Net",
      description: "Protect windows, galleries, and open spaces with durable safety nets.",
    },
    {
      icon: Bird,
      title: "Pigeon Net for Society Duct",
      description: "Control pigeon nesting in society ducts with long-lasting professional installation.",
    },
    {
      icon: Grip,
      title: "Invisible Grill",
      description: "Modern safety with 316 Stainless Steel Cable. Perfect for child safety with premium look.",
    },
    {
      icon: Goal,
      title: "Sports Net",
      description: "Professional nets for Cricket, Football, Tennis. Indoor & outdoor installations available.",
    },
    {
      icon: Fence,
      title: "Bird S.S. Spikes",
      description: "Anti-roosting stainless steel spikes for building edges and ledges protection.",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional bird netting and safety net installation services for homes, societies, and commercial spaces in Pune.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-300 group"
              data-testid={`card-service-${index}`}
            >
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
