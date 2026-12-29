
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Pillars from "./components/Pillars.jsx";
import LifeReadiness from "./components/LifeReadiness.jsx";
import ParentExplorer from "./components/ParentExplorer.jsx";
import ProgramGallery from "./components/ProgramGallery.jsx";
import GrowthJourney from "./components/GrowthJourney.jsx";
import FAQ from "./components/FAQ.jsx";
import ClosingCTA from "./components/ClosingCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Pillars />
        <LifeReadiness />
        <ParentExplorer />
        <ProgramGallery />
        <GrowthJourney />
        <FAQ />
        <ClosingCTA />
      </main>

      <Footer />
    </>
  );
}
