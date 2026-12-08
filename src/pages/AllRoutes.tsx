import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import PublicNavigation from "@/components/PublicNavigation";
import AllRoutesHero from "@/components/AllRoutesHero";
import AllRoutesRegionLinks from "@/components/AllRoutesRegionLinks";
import About from "@/components/About";
import Services from "@/components/Services";
import ImpressiveService from "@/components/ImpressiveService";
import Features from "@/components/Features";
import FeaturesHomeCopy from "@/components/FeaturesHomeCopy";
import Pricing, { type VehicleType } from "@/components/Pricing";
import VehicleControls from "@/components/pricing/VehicleControls";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

const AllRoutes = () => {
  const location = useLocation();
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("car");

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (!hash) return;

    let cancelled = false;
    let attempts = 0;

    const tryScroll = () => {
      if (cancelled) return;
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      attempts += 1;
      if (attempts < 20) window.setTimeout(tryScroll, 50);
    };

    window.setTimeout(tryScroll, 0);
    return () => { cancelled = true; };
  }, [location.hash]);

  return (
    <div className="luxury-preview min-h-screen flex flex-col">
      <Header restoreOriginalOnSmallScreens />
      <PublicNavigation />
      <main className="flex-1">
        <AllRoutesHero />
        <section className="features-home-vehicle-controls pricing-reference-body -mt-[140px]" aria-label="Vehicle selection">
          <div className="prb-content prb-vehicle-content">
            <VehicleControls vehicle={selectedVehicle} onVehicleChange={setSelectedVehicle} />
          </div>
        </section>
        <section className="all-routes-coverage-section" aria-label="Route coverage">
          <AllRoutesRegionLinks />
          <div className="all-routes-body-offset">
            <FeaturesHomeCopy
              showAllRoutesButton={false}
              sectionTitle="Browse by Area"
              sectionDescription="Select your pickup and drop-off areas to see the price."
              useAreaIcon
              showUtapaoCard
            />
          </div>
        </section>
        <About />
        <Services />
        <Features />
        <Pricing selectedVehicle={selectedVehicle} onVehicleChange={setSelectedVehicle}>
          <ImpressiveService titleOverride="Recommended Passenger & Luggage Capacity" descriptionOverride="Capacity shown is a recommendation, not a restriction or guarantee. Actual comfort and luggage capacity may vary depending on passenger size, age, seating arrangement, and luggage size." />
          <Features compact vehicleType={selectedVehicle} />
        </Pricing>
        <BookingSection selectedVehicle={selectedVehicle} />
      </main>
      <Footer />
    </div>
  );
};

export default AllRoutes;
