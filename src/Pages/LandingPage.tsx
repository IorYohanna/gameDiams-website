import Hero from "../Components/LandingPage/HeroSection";
import IdentitySection from "../Components/LandingPage/IdentitySection";
import GameCards from "../Components/LandingPage/ui/GamesCards";
import GridMenu from "../Components/LandingPage/ui/GridMenu";
import { Partners } from "../Components/LandingPage/ui/Parteners";
import Footer from "../Components/ui/Footer";
import Navbar from "../Components/ui/NavBar";
import NoiseOverlay from "../Components/ui/NoiseOverlay";

function LandingPage() {
  return (
    <div className="antialiased min-h-screen bg-[#020617] text-white overflow-x-hidden selection:bg-[#1d4ed8] selection:text-white">
      <NoiseOverlay />
      <Navbar />

      <main>
        <Hero />
        <Partners/>

        <div className="relative">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#00e1ff] rounded-full blur-[180px] opacity-5 -z-10 pointer-events-none mix-blend-screen"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#1d4ed8] rounded-full blur-[200px] opacity-10 -z-10 pointer-events-none mix-blend-screen"></div>

          <GameCards />
          <IdentitySection />
          <GridMenu />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;
