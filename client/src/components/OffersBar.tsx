import { Shield, Percent, Clock } from "lucide-react";

export default function OffersBar() {
  const offers = [
    {
      icon: Shield,
      title: "5 Years Warranty",
      description: "Premium quality guaranteed",
    },
    {
      icon: Percent,
      title: "50% Discount",
      description: "Special offer for new customers",
    },
    {
      icon: Clock,
      title: "Same Day Installation",
      description: "Quick & professional service",
    },
  ];

  return (
    <section className="bg-primary py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="flex items-center justify-center md:justify-start gap-4 text-center md:text-left"
              data-testid={`offer-item-${index}`}
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <offer.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{offer.title}</h3>
                <p className="text-sm text-white/80">{offer.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
