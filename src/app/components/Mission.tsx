import { Heart, Target, Users } from "lucide-react";
import { Card } from "./ui/card";

export function Mission() {
  return (
    <section id="mission" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">
            Our <span className="text-orange-600">Mission</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine artificial intelligence, digital health, telemedicine, multilingual 
            communication, and emotional care to create a compassionate maternal health companion 
            that supports women before, during, and after pregnancy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 border-orange-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
              <Heart className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl mb-3">Compassionate Care</h3>
            <p className="text-gray-600">
              Providing empathetic, culturally-sensitive support that addresses both medical 
              and emotional needs of mothers in vulnerable communities.
            </p>
          </Card>

          <Card className="p-8 border-orange-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Target className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl mb-3">Early Detection</h3>
            <p className="text-gray-600">
              Using AI to identify maternal health risks like anemia, preeclampsia, and 
              gestational diabetes before they become life-threatening complications.
            </p>
          </Card>

          <Card className="p-8 border-orange-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
              <Users className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl mb-3">Accessible to All</h3>
            <p className="text-gray-600">
              Breaking barriers with multilingual support, offline capabilities, and 
              compatibility across mobile apps, WhatsApp, SMS, and USSD platforms.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
