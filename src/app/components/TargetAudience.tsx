import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Wifi, Globe, HeartHandshake, Home } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function TargetAudience() {
  const audiences = [
    { icon: MapPin, title: "Rural and Underserved Communities", description: "Reaching mothers in remote areas with limited healthcare infrastructure" },
    { icon: Home, title: "Low-Resource Healthcare Systems", description: "Supporting healthcare workers and facilities with AI-assisted insights" },
    { icon: Wifi, title: "Women with Limited Internet Access", description: "Offline-first design ensures support even in low-connectivity areas" },
    { icon: Globe, title: "Multilingual African Populations", description: "Communication in Kiswahili, Maasai, French, English, and more" },
    { icon: HeartHandshake, title: "Mothers Needing Emotional Guidance", description: "Comprehensive mental health and miscarriage support services" },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-orange-300 text-orange-700">
            Built Specifically For
          </Badge>
          <h2 className="text-4xl mb-4">
            Who We <span className="text-orange-600">Serve</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            MAMA-LENS AI was designed from the ground up to meet the unique needs of 
            marginalized communities across Africa
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            {audiences.map((audience, index) => {
              const Icon = audience.icon;
              return (
                <Card key={index} className="p-6 border-orange-100 hover:border-orange-300 transition-colors">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-orange-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">{audience.title}</h3>
                      <p className="text-gray-600">{audience.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-orange-200 rounded-3xl blur-2xl opacity-40"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1580688967149-1c842af3177b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYWFzYWklMjB3b21lbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzc5NzI5OTE4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Maasai woman in traditional dress"
              className="relative rounded-3xl shadow-xl w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
