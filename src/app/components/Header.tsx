import { useState } from "react";
import { Menu, X, BarChart3 } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <BarChart3 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">
              DataExpert
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:gap-6">
            <button
              onClick={() => scrollToSection("services")}
              className="text-base cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-base cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-base cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-base cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-base cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-base cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-accent cursor-pointer text-accent-foreground hover:bg-accent/90"
            >
              Get Free Consultation
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("services")}
                className="text-base text-muted-foreground hover:text-foreground text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-base text-muted-foreground hover:text-foreground text-left"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("process")}
                className="text-base text-muted-foreground hover:text-foreground text-left"
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-base text-muted-foreground hover:text-foreground text-left"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-base text-muted-foreground hover:text-foreground text-left"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-base text-muted-foreground hover:text-foreground text-left"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Get Free Consultation
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
