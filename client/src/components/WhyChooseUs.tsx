import { Check } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Professional & Experienced Technicians",
      description: "Trained installers with years of expertise in safety net installation.",
    },
    {
      title: "Premium Quality Nets",
      description: "High-quality HDPE, UV protected & weather resistant materials.",
    },
    {
      title: "Quick Same-Day Installation",
      description: "Fast service with perfect finishing on the same day.",
    },
    {
      title: "Affordable Rates",
      description: "Competitive pricing without compromising on quality.",
    },
    {
      title: "50% Discount Offer",
      description: "Special discount for new customers. Limited time offer!",
    },
    {
      title: "5 Years Warranty",
      description: "Complete peace of mind with our long-term warranty.",
    },
    {
      title: "Free Site Visit",
      description: "No-obligation site inspection and quote at no cost.",
    },
    {
      title: "Customer Satisfaction Guarantee",
      description: "We ensure 100% satisfaction with our work.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Us?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            GuruKrupa Bird Netting Services is Pune's trusted choice for professional safety net installation.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 bg-background rounded-xl border border-border"
              data-testid={`feature-item-${index}`}
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
