import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import FabricClosing from '../components/fabric-page/FabricClosing';
import FabricDemos from '../components/fabric-page/FabricDemos';
import FabricHero from '../components/fabric-page/FabricHero';
import FabricShaping from '../components/fabric-page/FabricShaping';
import FabricSpecs from '../components/fabric-page/FabricSpecs';
import MembraneFeatures from '../components/fabric-page/MembraneFeatures';
import PartnerBlock from '../components/fabric-page/PartnerBlock';
import SliderBand from '../components/fabric-page/SliderBand';
import FloatingActions from '../components/layout/FloatingActions';
import Footer from '../components/layout/Footer';
import MobileActionBar from '../components/layout/MobileActionBar';
import Navbar from '../components/layout/Navbar';
import ScrollProgress from '../components/layout/ScrollProgress';
import FabricGuide from '../components/sections/FabricGuide';
import FabricPreview from '../components/sections/FabricPreview';
import HowItWorks from '../components/sections/how-it-works/HowItWorks';
import { mill } from '../data/fabric';
import { workshop } from '../data/workshop';
import { ui } from '../data/site';
import { interceptAnchorClicks, scrollToHash, startSmoothScroll } from '../lib/smoothScroll';

/** /fabric: "From roll to roof". Same navbar, footer and action buttons as the homepage. */
export default function FabricPage() {
  useEffect(() => startSmoothScroll(), []);
  useEffect(() => interceptAnchorClicks(), []);
  // A deep link such as /fabric#compare.
  useEffect(() => {
    if (location.hash.length > 1) requestAnimationFrame(() => scrollToHash(location.hash));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        {ui.skipLink}
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <FabricHero />
        <FabricPreview id="made-of" large weave="basket" />
        <PartnerBlock />
        <SliderBand id="mill" copy={mill} tone="navy" />
        <MembraneFeatures />
        <SliderBand id="workshop" copy={workshop} tone="sky" />
        <FabricDemos />
        <FabricGuide />
        <HowItWorks />
        <FabricSpecs />
        <FabricShaping />
        <FabricClosing />
      </main>
      <Footer />
      <FloatingActions />
      <MobileActionBar />
    </MotionConfig>
  );
}
