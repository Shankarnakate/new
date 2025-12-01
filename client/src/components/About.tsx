import { Shield, Sun, Award, Users, Zap, CheckCircle } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: Shield, text: "High-Quality HDPE Bird Nets" },
    { icon: Sun, text: "UV Protected & Weather Resistant" },
    { icon: Award, text: "Safety-Certified Invisible Grill" },
    { icon: Users, text: "Trained Professional Installers" },
    { icon: Zap, text: "Fast Service & Perfect Finishing" },
    { icon: CheckCircle, text: "5 Years Warranty" },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Us
          </h2>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-center mb-12">
          <p className="text-muted-foreground text-lg leading-relaxed">
            <span className="text-foreground font-semibold">GuruKrupa Bird Netting Services</span> is 
            Pune's trusted and professional bird netting company. For many years, we have been providing 
            safe, strong, and high-quality Bird Net and Invisible Grill installation services for homes, 
            flats, societies, shops, and commercial spaces.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4">
            Our mission is to protect your space and maintain cleanliness. We take pride in delivering 
            excellent workmanship with customer satisfaction as our top priority.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 rounded-lg bg-muted/50"
              data-testid={`about-highlight-${index}`}
            >
              <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="font-medium text-foreground">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
