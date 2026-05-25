import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Watch, Cpu, Bell, FileText, WifiOff, Sparkles } from "lucide-react";

export function FutureInnovations() {
  const innovations = [
    { icon: Watch, title: "IoT Wearable Integration", description: "Continuous maternal health monitoring through smartwatches and wearable devices", status: "In Development" },
    { icon: Cpu, title: "Advanced AI Predictive Analytics", description: "Machine learning models that predict complications days or weeks in advance", status: "Research Phase" },
    { icon: Bell, title: "Emergency Alert Systems", description: "Automated emergency notifications to healthcare providers and family members", status: "Planned" },
    { icon: FileText, title: "Electronic Maternal Health Records", description: "Secure, portable health records accessible across the healthcare system", status: "In Development" },
    { icon: WifiOff, title: "Offline-First Healthcare Support", description: "Full functionality even in areas with zero internet connectivity", status: "In Development" },
    { icon: Sparkles, title: "Community Health Networks", description: "Peer support systems connecting mothers with similar experiences", status: "Planned" },
  ];

  const statusColors: Record<string, string> = {
    "In Development": "bg-orange-100 text-orange-700",
    "Research Phase": "bg-orange-200 text-orange-800",
    "Planned": "bg-blue-100 text-blue-700",
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-orange-300 text-orange-700">
            What's Next
          </Badge>
          <h2 className="text-4xl mb-4">
            Future <span className="text-orange-600">Innovations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're continuously expanding MAMA-LENS AI's capabilities to better serve mothers 
            and healthcare systems across Africa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((innovation, index) => {
            const Icon = innovation.icon;
            return (
              <Card key={index} className="p-6 border-orange-100 hover:border-orange-300 transition-all hover:shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Icon className="h-6 w-6 text-orange-600" />
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${statusColors[innovation.status]}`}>
                    {innovation.status}
                  </span>
                </div>
                <h3 className="text-lg mb-2">{innovation.title}</h3>
                <p className="text-gray-600 text-sm">{innovation.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 italic">
            Research in AI-IoT maternal healthcare systems supports the feasibility of these 
            integrations for resource-constrained settings across Africa and beyond.
          </p>
        </div>
      </div>
    </section>
  );
}
