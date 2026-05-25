import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Code, Stethoscope, Palette, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Team() {
  const expertise = [
    { icon: Code, title: "Computer Science", description: "Machine learning, AI development, and software engineering" },
    { icon: Stethoscope, title: "Medicine & Healthcare", description: "Clinical knowledge and maternal health expertise" },
    { icon: Palette, title: "Digital Product Design", description: "Human-centered design and user experience" },
    { icon: Users, title: "African Localization", description: "Cultural adaptation and community engagement" },
  ];

  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-orange-300 text-orange-700">
            About Us
          </Badge>
          <h2 className="text-4xl mb-4">
            Team & <span className="text-orange-600">Innovation</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A multidisciplinary team of students and collaborators combining medicine, technology, 
            and design to revolutionize maternal healthcare in Africa
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="absolute inset-0 bg-orange-200 rounded-3xl blur-2xl opacity-40"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1595548738558-08957bc54589?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxNYWFzYWklMjB3b21lbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzc5NzI5OTE4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Maasai woman in traditional dress"
              className="relative rounded-3xl shadow-xl w-full h-[500px] object-cover"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl">Our Approach</h3>
            <p className="text-gray-600 leading-relaxed">
              MAMA-LENS AI is being developed by a passionate team combining expertise from 
              medicine and computer science. We believe that the intersection of healthcare 
              knowledge and cutting-edge technology is where real innovation happens.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our initiative aligns with broader maternal digital health innovation efforts 
              across Africa and other low-resource settings, leveraging research-backed 
              approaches to AI-powered healthcare.
            </p>
            <div className="pt-4">
              <h4 className="text-lg mb-4">Our Expertise</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {expertise.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Icon className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                      <div>
                        <div className="text-sm mb-1">{item.title}</div>
                        <div className="text-xs text-gray-600">{item.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <Card className="p-12 bg-orange-600 border-0 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-5xl mb-6">"</div>
            <h3 className="text-3xl mb-4">
              MAMA-LENS AI — Seeing Every Mother Through Compassion, Intelligence, and Care.
            </h3>
            <p className="text-orange-100">
              Our mission is to ensure that every mother, regardless of where she lives or her 
              circumstances, has access to the care, support, and technology she deserves.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
