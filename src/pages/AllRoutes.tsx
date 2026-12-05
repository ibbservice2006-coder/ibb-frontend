import Header from "@/components/Header";
import PublicNavigation from "@/components/PublicNavigation";
import Footer from "@/components/Footer";
import PopularRouteCard from "@/components/pricing/PopularRouteCard";
import { allTables } from "@/data/pricingDataComplete";
import { MapPin } from "lucide-react";
import "@/components/pricing/pricing-reference-body.css";
import "./all-routes.css";

type RouteCardData = {
  id: string;
  title: string;
  image: string;
  duration: string;
  priceDestination: string;
  previewPrice?: number;
  alt: string;
  destinationLines?: string[];
  zone: string;
};

const routeCards: RouteCardData[] = [
  { id: "airports", title: "Airports", image: "/pricing-reference/airport-card-218x100.png", duration: "≈ 1–1.5 hrs", priceDestination: "Bangkok - Suvarnabhumi Airport", alt: "Bangkok to Suvarnabhumi and Don Mueang airports", destinationLines: ["Suvarnabhumi (BKK)", "Don Mueang (DMK)"], zone: "Central Region" },
  { id: "amphawa", title: "Amphawa", image: "/pricing-reference/amphawa-home.webp", duration: "≈ 2 hrs", priceDestination: "Bangkok - Samut Songkhram", alt: "Bangkok to Amphawa Floating Market", destinationLines: ["Amphawa", "Floating Market"], zone: "Central Region" },
  { id: "khao-yai", title: "Khao Yai", image: "/pricing-reference/khao-yai-home.webp", duration: "≈ 2.5 hrs", priceDestination: "Bangkok - Khao Yai", alt: "Bangkok to Khao Yai", zone: "Central Region" },
  { id: "ayutthaya", title: "Ayutthaya", image: "/pricing-reference/ayutthaya-home.webp", duration: "≈ 1.5 hrs", priceDestination: "Bangkok - Ayutthaya", alt: "Bangkok to Ayutthaya", zone: "Central Region" },
  { id: "maeklong-damnoen", title: "Maeklong and Damnoen", image: "/pricing-reference/maeklong-damnoen-home.webp", duration: "≈ 2 hrs", priceDestination: "Bangkok - Samut Songkhram", alt: "Bangkok to Maeklong Railway Market and Damnoen Saduak Floating Market", destinationLines: ["Maeklong Railway Market", "Damnoen Saduak Floating Market"], zone: "Central Region" },
  { id: "pattaya", title: "Pattaya", image: "/pricing-reference/pattaya-home-card.webp", duration: "≈ 2.5 hrs", priceDestination: "Bangkok - Pattaya", alt: "Bangkok to Pattaya", zone: "The East of Thailand" },
  { id: "ban-phe", title: "Ban Phe Pier", image: "/pricing-reference/ban-phe-home.webp", duration: "≈ 3 hrs", priceDestination: "Bangkok - Ban Phe", previewPrice: 3200, alt: "Bangkok to Ban Phe Pier and Koh Samet", destinationLines: ["Ban Phe Pier", "(Koh Samet)"], zone: "The East of Thailand" },
  { id: "koh-chang", title: "Koh Chang", image: "/pricing-reference/koh-chang-home.webp", duration: "≈ 6 hrs", priceDestination: "Bangkok - Koh Chang", alt: "Bangkok to Koh Chang, Koh Kood and Laem Sok", destinationLines: ["Koh Chang", "Koh Kood (Laem Sok)"], zone: "The East of Thailand" },
  { id: "phuket", title: "Phuket", image: "/pricing-reference/phuket-home.webp", duration: "≈ 12 hrs", priceDestination: "Bangkok - Phuket", alt: "Bangkok to Phuket Old Town", zone: "The South of Thailand" },
  { id: "hua-hin", title: "Hua Hin", image: "/pricing-reference/hua-hin-home.webp", duration: "≈ 2.5 hrs", priceDestination: "Bangkok - Hua Hin", alt: "Bangkok to Hua Hin", zone: "The South of Thailand" },
  { id: "river-kwai", title: "River Kwai", image: "/pricing-reference/river-kwai-home.webp", duration: "≈ 2.5 hrs", priceDestination: "Bangkok - Kanchanaburi", alt: "Bangkok to River Kwai, Kanchanaburi", zone: "The West of Thailand" },
];

const zoneOrder = ["Central Region", "The East of Thailand", "The South of Thailand", "The West of Thailand"];

const getPrice = (destination: string, previewPrice?: number) => {
  if (previewPrice !== undefined) return `฿${previewPrice.toLocaleString("en-US")}`;
  const row = allTables.flatMap((table) => table.data.car).find((item) => item.destination === destination);
  return typeof row?.standard === "number" ? `฿${row.standard.toLocaleString("en-US")}` : "Contact us";
};

const AllRoutes = () => (
  <div className="luxury-preview all-routes-page min-h-screen flex flex-col">
    <Header restoreOriginalOnSmallScreens />
    <PublicNavigation portalHref="/landing" portalLabel="Back to Home" />
    <main className="all-routes-main flex-1 pricing-reference-body">
      <section className="all-routes-hero" aria-labelledby="all-routes-title">
        <div className="all-routes-hero-inner">
          <div className="prb-heading-group">
            <div>
              <h1 id="all-routes-title">All Routes</h1>
              <p>Explore our fixed-price shuttle routes across Thailand.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="all-routes-content" aria-label="All shuttle routes">
        {zoneOrder.map((zone) => (
          <section className="all-routes-zone" key={zone} aria-labelledby={`zone-${zone.replaceAll(" ", "-").toLowerCase()}`}>
            <div className="all-routes-zone-heading">
              <MapPin className="prb-section-icon" size={42} fill="currentColor" aria-hidden="true" />
              <h2 id={`zone-${zone.replaceAll(" ", "-").toLowerCase()}`}>{zone}</h2>
            </div>
            <div className="all-routes-grid">
              {routeCards.filter((route) => route.zone === zone).map((route) => (
                <PopularRouteCard
                  key={route.id}
                  image={route.image}
                  alt={route.alt}
                  title={route.title}
                  duration={route.duration}
                  price={getPrice(route.priceDestination, route.previewPrice)}
                  destinationLines={route.destinationLines}
                  airportDuration={route.id === "airports"}
                  marketRoute={route.id === "maeklong-damnoen"}
                />
              ))}
            </div>
          </section>
        ))}
      </section>
    </main>
    <Footer />
  </div>
);

export default AllRoutes;
