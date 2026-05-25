import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import logoImg from "../../imports/mama_lens_ai_logo.png";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Origin", href: "#origin" },
    { name: "Mission", href: "#mission" },
    { name: "Features", href: "#features" },
    { name: "Impact", href: "#impact" },
    { name: "Team", href: "#team" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="MAMA-LENS AI Logo" className="h-16 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-orange-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a href="https://mama-lens.netlify.app" target="_blank" rel="noopener noreferrer">
              <Button className="bg-orange-600 hover:bg-orange-700">
                Get Started
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-orange-50"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-700 hover:text-orange-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <Button className="w-full bg-orange-600 hover:bg-orange-700">
              Get Started
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
