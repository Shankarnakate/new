import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    "Balcony Bird Net",
    "Window Safety Net",
    "Pigeon Net",
    "Invisible Grill",
    "Sports Net",
    "Bird Spikes",
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">GK</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">GuruKrupa</h3>
                <p className="text-xs text-background/70">Bird Netting Services</p>
              </div>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Pune's trusted bird netting company. Professional installation of safety nets, invisible grills, and more. Your safety is our priority.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-background/80 hover:text-background transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-background/80">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:7798857558"
                  className="flex items-center gap-2 text-sm text-background/80 hover:text-background transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone className="w-4 h-4" />
                  7798857558
                </a>
              </li>
              <li>
                <a
                  href="mailto:mbirdnetting@gmail.com"
                  className="flex items-center gap-2 text-sm text-background/80 hover:text-background transition-colors"
                  data-testid="footer-email"
                >
                  <Mail className="w-4 h-4" />
                  mbirdnetting@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Alandi, Pune, Maharashtra</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-10 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <p>&copy; {currentYear} GuruKrupa Bird Netting Services. All rights reserved.</p>
            <p>Serving Pune & Surrounding Areas</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
