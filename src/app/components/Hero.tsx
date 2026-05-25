import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm">
                🌍 Serving Marginalized Communities Across Africa
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl">
              <span className="text-orange-600">
                Seeing Every Mother
              </span>
              <br />
              Through Compassion, Intelligence, and Care
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              MAMA-LENS AI is an AI-powered maternal health companion that detects anemia, 
              assesses pregnancy risks, and provides emotional support to mothers in rural 
              and underserved communities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://mama-lens.netlify.app" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-lg px-8">
                  Explore Platform
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a href="https://mama-lens.netlify.app" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 text-lg px-8">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-orange-100">
              <div>
                <div className="text-3xl text-orange-600">50K+</div>
                <div className="text-sm text-gray-600">Mothers Reached</div>
              </div>
              <div>
                <div className="text-3xl text-orange-600">5</div>
                <div className="text-sm text-gray-600">Languages Supported</div>
              </div>
              <div>
                <div className="text-3xl text-orange-600">24/7</div>
                <div className="text-sm text-gray-600">AI Support</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-orange-300 rounded-3xl blur-3xl opacity-30"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1520584229410-24ebf86ad31c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxNYWFzYWklMjB3b21lbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzc5NzI5OTE4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Maasai woman in traditional dress"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
