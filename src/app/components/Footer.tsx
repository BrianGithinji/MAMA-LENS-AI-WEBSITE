import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Mail, MapPin, Phone, Heart } from "lucide-react";
import logoImg from "../../imports/mama_lens_ai_logo.png";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <img src={logoImg} alt="MAMA-LENS AI Logo" className="h-16 w-auto mb-4" />
            <p className="text-gray-600 mb-6 max-w-md">
              An AI-powered maternal health companion providing compassionate care, 
              early risk detection, and emotional support to mothers in marginalized 
              communities across Africa.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="h-5 w-5 text-orange-600" />
                <span>Serving Communities Across Africa</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="h-5 w-5 text-orange-600" />
                <span>contact@mamalens.ai</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="h-5 w-5 text-orange-600" />
                <span>24/7 Support Available</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-600 hover:text-orange-600 transition-colors">Home</a></li>
              <li><a href="#mission" className="text-gray-600 hover:text-orange-600 transition-colors">Our Mission</a></li>
              <li><a href="#features" className="text-gray-600 hover:text-orange-600 transition-colors">Features</a></li>
              <li><a href="#impact" className="text-gray-600 hover:text-orange-600 transition-colors">Impact</a></li>
              <li><a href="#team" className="text-gray-600 hover:text-orange-600 transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Stay Updated</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Get the latest updates on our platform and maternal health innovations.
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                className="border-orange-200 focus:border-orange-400"
              />
              <Button className="w-full bg-orange-600 hover:bg-orange-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm text-center md:text-left">
              © 2026 MAMA-LENS AI. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-orange-500 fill-orange-500" />
              <span>for mothers everywhere</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
