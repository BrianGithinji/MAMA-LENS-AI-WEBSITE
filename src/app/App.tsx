import { Hero } from "./components/Hero";
import { Origin } from "./components/Origin";
import { Mission } from "./components/Mission";
import { TargetAudience } from "./components/TargetAudience";
import { Features } from "./components/Features";
import { Impact } from "./components/Impact";
import { FutureInnovations } from "./components/FutureInnovations";
import { Team } from "./components/Team";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-50">
      <Navigation />
      <Hero />
      <Origin />
      <Mission />
      <TargetAudience />
      <Features />
      <Impact />
      <FutureInnovations />
      <Team />
      <Footer />
    </div>
  );
}
