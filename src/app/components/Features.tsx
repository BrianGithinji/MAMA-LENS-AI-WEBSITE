import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Brain, Bot, Languages, Smartphone, Video, HeartPulse } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Maternal Risk Assessment",
      description: "Advanced machine learning analyzes symptoms, pregnancy history, vital signs, and behavioral patterns to identify complications early.",
      detections: ["Preeclampsia","Gestational Diabetes","Miscarriage Risks","Anemia","Hypertension","Postpartum Complications"],
    },
    {
      icon: Bot,
      title: "Digital AI Avatar Assistant",
      description: "A compassionate, human-like avatar that communicates through voice, facial expressions, and culturally-relevant dialogue.",
      detections: ["Explains Symptoms","Guides Prenatal Care","Mental Wellness Support","Nutrition Education","Danger Sign Recognition","Clinic Visit Preparation"],
    },
    {
      icon: Languages,
      title: "Multilingual African Language Support",
      description: "Breaking language barriers with localized support for diverse African communities.",
      detections: ["Kiswahili","Maasai","French","English","Additional Local Languages","Cultural Adaptation"],
    },
    {
      icon: Smartphone,
      title: "Multi-Platform Accessibility",
      description: "Designed to work across all devices and platforms, ensuring no mother is left behind.",
      detections: ["Mobile Apps","WhatsApp Integration","SMS Support","USSD Compatibility","Web Platforms","Offline Mode"],
    },
    {
      icon: Video,
      title: "Telemedicine Integration",
      description: "Direct connection to healthcare professionals for remote consultations and specialist care.",
      detections: ["Virtual Consultations","Emergency Referrals","Specialist Guidance","Mental Health Counseling","Follow-up Care","24/7 Support Access"],
    },
    {
      icon: HeartPulse,
      title: "Emotional & Miscarriage Support",
      description: "Trauma-informed mental health support that addresses the often-silent suffering around pregnancy loss.",
      detections: ["Mental Wellness Check-ins","AI-Guided Counseling","Trauma-Informed Care","Recovery Guidance","Community Support","Stigma Reduction"],
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-orange-300 text-orange-700">
            Comprehensive Support
          </Badge>
          <h2 className="text-4xl mb-4">
            Key <span className="text-orange-600">Features</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A complete ecosystem of AI-powered tools designed to protect and support mothers 
            throughout their pregnancy journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-8 border-orange-100 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="space-y-2">
                  {feature.detections.map((detection, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                      <span className="text-gray-600">{detection}</span>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1696299872177-0ddd9ba95b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWFzYWklMjB3b21lbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzc5NzI5OTE4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Maasai women in traditional dress"
              className="w-full h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-white">Serving Maasai Communities</p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1683152510469-85d3dc7092a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWFzYWklMjBtb3RoZXIlMjBjaGlsZCUyMEtlbnlhJTIwVGFuemFuaWF8ZW58MXx8fHwxNzc5NzI5OTE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Maasai women walking"
              className="w-full h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-white">Community-Based Care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
