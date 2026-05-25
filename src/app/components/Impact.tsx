import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Shield, Activity, GraduationCap, Heart, HeartHandshake, Stethoscope } from "lucide-react";

export function Impact() {
  const impacts = [
    { icon: Shield, title: "Reduce Preventable Maternal Deaths", description: "Early detection and intervention to save lives in vulnerable communities" },
    { icon: Activity, title: "Improve Early Complication Detection", description: "AI-powered monitoring identifies risks before they become critical" },
    { icon: GraduationCap, title: "Increase Maternal Health Education", description: "Empowering mothers with knowledge about prenatal care and danger signs" },
    { icon: Heart, title: "Expand Access to Reproductive Healthcare", description: "Breaking geographic and economic barriers to quality maternal care" },
    { icon: HeartHandshake, title: "Provide Emotional Care After Pregnancy Loss", description: "Trauma-informed support for mothers experiencing miscarriage and grief" },
    { icon: Stethoscope, title: "Support Healthcare Workers", description: "AI-assisted insights help clinicians make better decisions in resource-limited settings" },
  ];

  return (
    <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-orange-300 text-orange-700">
            Creating Change
          </Badge>
          <h2 className="text-4xl mb-4">
            Target <span className="text-orange-600">Impact</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our vision extends beyond technology—we're working to transform maternal healthcare 
            outcomes across Africa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {impacts.map((impact, index) => {
            const Icon = impact.icon;
            return (
              <Card key={index} className="p-6 border-orange-100 bg-orange-50 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg mb-2">{impact.title}</h3>
                <p className="text-gray-600 text-sm">{impact.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 bg-orange-600 rounded-3xl p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-2">830</div>
              <div className="text-orange-100">Women die daily from preventable pregnancy complications</div>
            </div>
            <div>
              <div className="text-5xl mb-2">94%</div>
              <div className="text-orange-100">Of maternal deaths occur in low-resource settings</div>
            </div>
            <div>
              <div className="text-5xl mb-2">2/3</div>
              <div className="text-orange-100">Of maternal deaths could be prevented with proper care</div>
            </div>
            <div>
              <div className="text-5xl mb-2">AI</div>
              <div className="text-orange-100">Can predict complications with 85%+ accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
