import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageCircle, Shield, Award, Percent } from "lucide-react";
import heroImage from "@assets/image-9.png";

interface HeroProps {
  onContactClick?: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  const services = [
    "Balcony Net",
    "Window Net",
    "Pigeon Net",
    "Invisible Grill",
    "Sports Net",
  ];

  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-[85vh] flex items-center"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional Bird Netting Installation by GuruKrupa Services Pune"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          {/* Offer Badge */}
          <Badge
            className="mb-6 bg-accent text-accent-foreground border-accent-border px-4 py-2 text-sm font-semibold"
            data-testid="badge-offer"
          >
            <Percent className="w-4 h-4 mr-2" />
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            GuruKrupa Bird Netting Services
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-6">
            Pune's Trusted Safety Net Installation Experts
          </p>

          {/* Services Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {services.map((service) => (
              <Badge
                key={service}
                variant="outline"
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 px-3 py-1"
                data-testid={`badge-service-${service.toLowerCase().replace(" ", "-")}`}
              >
                {service}
              </Badge>
            ))}
          </div>

          {/* Trust Points */}
          <div className="flex flex-wrap gap-4 md:gap-6 mb-8 text-white/90">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-medium">High Quality Installation</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span className="font-medium">5 Years Warranty</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="text-lg px-8 py-6"
              asChild
              data-testid="button-call-hero"
            >
              <a href="tel:7798857558">
                <Phone className="w-5 h-5 mr-2" />
                Call Now: 7798857558
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
              asChild
              data-testid="button-whatsapp-hero"
            >
              <a
                href="https://wa.me/917798857558"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Timing Info */}
          <p className="mt-6 text-white/70 text-sm">
            Available 9 AM - 9 PM | Location: Alandi, Pune
          </p>
        </div>
      </div>
    </section>
  );
}
