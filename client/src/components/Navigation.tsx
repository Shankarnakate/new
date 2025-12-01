import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";

interface NavigationProps {
  onNavigate?: (section: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", section: "home" },
    { label: "About", section: "about" },
    { label: "Services", section: "services" },
    { label: "Gallery", section: "gallery" },
    { label: "Contact", section: "contact" },
  ];

  const handleNavClick = (section: string) => {
    onNavigate?.(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg md:text-xl">GK</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-bold text-foreground leading-tight">GuruKrupa</h1>
              <p className="text-xs text-muted-foreground leading-tight">Bird Netting Services</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => handleNavClick(link.section)}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover-elevate rounded-md transition-colors"
                data-testid={`nav-link-${link.section}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Phone & CTA */}
          <div className="flex items-center gap-2 md:gap-4">
            <a
              href="tel:7798857558"
              className="hidden md:flex items-center gap-2 text-primary font-semibold"
              data-testid="phone-header"
            >
              <Phone className="w-4 h-4" />
              <span>7798857558</span>
            </a>
            <Button
              asChild
              className="hidden sm:flex"
              data-testid="button-call-now-header"
            >
              <a href="tel:7798857558">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-border">
            <nav className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.section}
                  onClick={() => handleNavClick(link.section)}
                  className="px-4 py-3 text-left text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors"
                  data-testid={`mobile-nav-link-${link.section}`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href="tel:7798857558"
                className="mt-2"
                data-testid="button-call-now-mobile"
              >
                <Button className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now: 7798857558
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
