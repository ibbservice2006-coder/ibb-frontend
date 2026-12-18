import convenienceImg from "@/assets/features/convenience.jpg";
import safetyImg from "@/assets/features/safety.jpg";
import standardSedanImg from "@/assets/features/vehicles/standard-sedan.png";
import executiveSedanImg from "@/assets/features/vehicles/executive-sedan.webp";
import evSedanImg from "@/assets/features/vehicles/ev-sedan.webp";
import suvImg from "@/assets/features/vehicles/suv.png";
import premiumImg from "@/assets/features/vehicles/premium.webp";
import luxuryImg from "@/assets/features/vehicles/luxury.webp";
import standardVanImg from "@/assets/features/vehicles/standard-van.webp";
import executiveVanImg from "@/assets/features/vehicles/executive-van.webp";
import premiumMpvImg from "@/assets/features/vehicles/premium-mpv.webp";
import luxuryMpvImg from "@/assets/features/vehicles/luxury-mpv.webp";
import minibusImg from "@/assets/features/vehicles/minibus.webp";
import mediumBusImg from "@/assets/features/vehicles/medium-bus.webp";
import { useLevel2Language } from "@/hooks/useLevel2Language";
import { useNavigate } from "react-router-dom";
import type { VehicleType } from "@/components/Pricing";
import { ArrowRight, ChevronRight, Clock3, Search } from "lucide-react";
import { allTables } from "@/data/pricingDataComplete";
import "@/components/pricing/pricing-reference-body.css";

interface FeaturesProps {
  compact?: boolean;
  vehicleType?: VehicleType;
  showAllRoutesButton?: boolean;
  sectionTitle?: string;
  sectionDescription?: string;
  useAreaIcon?: boolean;
  showUtapaoCard?: boolean;
  hideRiverKwaiCard?: boolean;
  hideHuaHinCard?: boolean;
  phuketCardImage?: string;
  phuketCardAlt?: string;
  phuketCardTitle?: string;
}

type VehicleCard = {
  title: string;
  model: string;
  passengers: number;
  smallBags: number;
  largeBags: number;
  image: string;
  alt: string;
};

const Features = ({ compact = false, vehicleType = "car", showAllRoutesButton = true, sectionTitle = "Popular Routes", sectionDescription = "Most requested routes with fixed prices.", useAreaIcon = false, showUtapaoCard = false, hideRiverKwaiCard = false, hideHuaHinCard = false, phuketCardImage, phuketCardAlt, phuketCardTitle }: FeaturesProps) => {
  const { t } = useLevel2Language();
  const navigate = useNavigate();

  const features = [
    {
      title: t('features.convenience', 'Convenience'),
      desc: t('features.convenienceDesc', 'Easy online booking with flexible scheduling and door-to-door service.'),
      image: convenienceImg,
      alt: "IBB Shuttle Convenience - Comfortable travel experience with premium amenities",
    },
    {
      title: t('features.safety', 'Safety'),
      desc: t('features.safetyDesc', 'Verified drivers, insured vehicles, and real-time GPS tracking for peace of mind.'),
      image: safetyImg,
      alt: "IBB Shuttle Safety - Professional drivers and verified vehicles for secure travel",
    },
  ];

  const vehicleCardsByType: Record<VehicleType, VehicleCard[]> = {
    car: [
      { title: "Standard Sedan", model: "Toyota Vios or equivalent", passengers: 2, smallBags: 2, largeBags: 2, image: standardSedanImg, alt: "IBB Standard Sedan vehicle" },
      { title: "Executive Sedan", model: "Toyota Camry or equivalent", passengers: 2, smallBags: 2, largeBags: 2, image: executiveSedanImg, alt: "IBB Executive Sedan vehicle" },
      { title: "EV Sedan", model: "GAC AION S or equivalent", passengers: 2, smallBags: 2, largeBags: 2, image: evSedanImg, alt: "IBB EV Sedan vehicle" },
      { title: "SUV", model: "Toyota Fortuner or equivalent", passengers: 4, smallBags: 4, largeBags: 4, image: suvImg, alt: "IBB SUV vehicle" },
      { title: "Premium", model: "Mercedes-Benz C-Class or equivalent", passengers: 2, smallBags: 2, largeBags: 2, image: premiumImg, alt: "IBB Premium vehicle" },
      { title: "Luxury", model: "Mercedes-Benz S-Class or equivalent", passengers: 2, smallBags: 2, largeBags: 2, image: luxuryImg, alt: "IBB Luxury vehicle" },
    ],
    van: [
      { title: "Standard Van", model: "Toyota Commuter or equivalent", passengers: 7, smallBags: 7, largeBags: 7, image: standardVanImg, alt: "IBB Standard Van vehicle" },
      { title: "Executive Van", model: "Toyota Commuter or equivalent", passengers: 7, smallBags: 7, largeBags: 7, image: executiveVanImg, alt: "IBB Executive Van vehicle" },
      { title: "Premium MPV", model: "Hyundai H-1 or equivalent", passengers: 4, smallBags: 4, largeBags: 4, image: premiumMpvImg, alt: "IBB Premium MPV vehicle" },
      { title: "Luxury MPV", model: "Toyota Alphard or equivalent", passengers: 2, smallBags: 2, largeBags: 2, image: luxuryMpvImg, alt: "IBB Luxury MPV vehicle" },
    ],
    bus: [
      { title: "Minibus", model: "Standard Minibus or equivalent", passengers: 14, smallBags: 0, largeBags: 0, image: minibusImg, alt: "IBB Minibus vehicle" },
      { title: "Medium Bus", model: "Medium Bus or equivalent", passengers: 24, smallBags: 24, largeBags: 24, image: mediumBusImg, alt: "IBB Medium Bus vehicle" },
    ],
  };

  const displayedFeatures = compact ? vehicleCardsByType[vehicleType] : features;
  const compactColumns = vehicleType === "car" ? "md:grid-cols-3" : "md:grid-cols-2";
  const compactCardWidth = vehicleType === "van" ? "w-[95%]" : "w-[92%]";
  const rows = allTables.flatMap(table => table.data[vehicleType]);
  const airportPrice = rows.find(row => row.destination === "Bangkok - Suvarnabhumi Airport")?.standard ?? "N/A";
  const pattayaRow = rows.find(row => row.destination === "Bangkok - Pattaya");
  const pattayaPrice = pattayaRow?.standard ?? "N/A";
  const banPhePrice = rows.find(row => row.destination === "Bangkok - Ban Phe")?.standard ?? 3200;
  const huaHinPrice = rows.find(row => row.destination === "Bangkok - Hua Hin")?.standard ?? 3500;
  const kohChangPrice = rows.find(row => row.destination === "Bangkok - Koh Chang")?.standard ?? 6000;
  const chanthaburiFare = rows.find(row => row.destination === "Bangkok - Chanthaburi")?.standard ?? "N/A";
  const chanthaburiPrice = typeof chanthaburiFare === "number" ? `฿${chanthaburiFare.toLocaleString("en-US")}` : chanthaburiFare;
  const bangsaenFare = rows.find(row => row.destination === "Bangkok - Bangsean")?.standard ?? 2100;
  const bangsaenPrice = typeof bangsaenFare === "number" ? `฿${bangsaenFare.toLocaleString("en-US")}` : bangsaenFare;
  const khaoYaiPrice = rows.find(row => row.destination === "Bangkok - Khao Yai")?.standard ?? 3500;
  const ayutthayaPrice = rows.find(row => row.destination === "Bangkok - Ayutthaya")?.standard ?? 2300;
  const riverKwaiPrice = rows.find(row => row.destination === "Bangkok - Kanchanaburi")?.standard ?? 3200;
  const phuketPrice = rows.find(row => row.destination === "Bangkok - Phuket")?.standard ?? 12500;
  const maeklongDamnoenPrice = rows.find(row => row.destination === "Bangkok - Samut Songkhram")?.standard ?? 2400;
  const amphawaPrice = rows.find(row => row.destination === "Bangkok - Samut Songkhram")?.standard ?? 2400;
  const allRoutesCards = [
    { title: "Bangkok ⇄ Wat Sothon Temple", image: "/all-routes-assets/new-routes/WatSothonTempleReflections.webp", alt: "Wat Sothon Temple in Chachoengsao", detail: "≈ 1.5 hrs", price: "฿2,600" },
    { title: "Bangkok ⇄ Amphawa Floating Market", image: "/pricing-reference/amphawa-home.webp", alt: "Bangkok to Amphawa Floating Market", detail: "≈ 2 hrs", price: "฿2,400" },
    { title: "Bangkok ⇄ Ayutthaya", image: "/pricing-reference/ayutthaya-home.webp", alt: "Bangkok to Ayutthaya", detail: "≈ 1.5 hrs", price: "฿2,300" },
    { title: "Bangkok ⇄ Khun Dan Dam", image: "/all-routes-assets/new-routes/KhunDanDamPanoramaandSpillway.webp", alt: "Khun Dan Dam panorama and spillway", detail: "≈ 2.5 hrs", price: "฿3,500" },
    { title: "Bangkok ⇄ Suan Phueng, Ratchaburi", image: "/all-routes-assets/new-routes/TranquilEnglishCountrysideSheepPasture.webp", alt: "Suan Phueng, Ratchaburi countryside with sheep pasture", detail: "≈ 2.5 hrs", price: "฿3,500" },
    { title: "Bangkok ⇄ Phra Pathom Chedi", image: "/all-routes-assets/new-routes/PhraPathomChediPanoramicVista.webp", alt: "Phra Pathom Chedi panoramic vista", detail: "≈ 1.5 hrs", price: "฿2,800" },
    { title: "Bangkok ⇄ Mahachai Seafood Market", image: "/all-routes-assets/new-routes/MahachaiSeafoodMarketStroll.webp", alt: "Mahachai seafood market", detail: "≈ 1.5 hrs", price: "฿2,400" },
    { title: "Bangkok ⇄ Chanthaburi", image: "/all-routes-assets/new-routes/SunsetOverChanthaburiRiverside.webp", alt: "Sunset over Chanthaburi Riverside", detail: "≈ 4 hrs", price: chanthaburiPrice },
    { title: "Bangkok ⇄ Laem Sok Pier Koh Kood & Koh Mak", image: "/all-routes-assets/new-routes/LaemSokPierFerryTerminal.webp", alt: "Laem Sok Pier ferry terminal in Trat", detail: "≈ 6 hrs", price: typeof kohChangPrice === "number" ? `฿${kohChangPrice.toLocaleString("en-US")}` : kohChangPrice },
    { title: "Bangkok ⇄ Bangsaen Beach (Chonburi)", image: "/all-routes-assets/new-routes/BangsaenWelcomeSign.webp", alt: "Welcome sign to Bangsaen Beach", detail: "≈ 2 hrs", price: bangsaenPrice },
    { title: "Bangkok ⇄ Laem Chabang Cruise Port (Chonburi)", image: "/all-routes-assets/new-routes/LaemChabangCruisePort.webp", alt: "Laem Chabang Cruise Port in Chonburi", detail: "≈ 2 hrs", price: "฿2,800" },
    { title: "Bangkok ⇄ Samae San (Chonburi)", image: "/all-routes-assets/new-routes/SunlitCoastalPodCabinResort.webp", alt: "Coastal pod cabin resort in Samae San, Chonburi", detail: "≈ 2.5 hrs", price: "฿3,200" },
    { title: "Bangkok ⇄ Ocean Marina Yacht Club (Na Jomtien)", image: "/all-routes-assets/new-routes/SunsetMarinawithLuxuryYachts.webp", alt: "Ocean Marina Yacht Club in Na Jomtien, Chonburi", detail: "≈ 1.5 hrs", price: "฿2,800" },
    { title: "Bangkok ⇄ Nong Nooch Garden (Na Jomtien)", image: "/all-routes-assets/new-routes/ThaiClassicalDanceonaGrandStage.webp", alt: "Thai cultural performance at Nong Nooch Tropical Garden in Na Jomtien", detail: "≈ 1.5 hrs", price: "฿2,800" },
  ];
  return (
    <section className="features-home-copy-section pricing-reference-body pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="prb-content prb-area-content">
        <section className="prb-areas" aria-labelledby="features-popular-heading">
          <div className="prb-section-heading">
            <div className="prb-heading-group">{useAreaIcon ? <img className="prb-section-icon prb-area-heading-icon" src="/all-routes-assets/location1.png" alt="" aria-hidden="true" /> : <svg className="prb-section-icon prb-popular-star" width="42" height="42" viewBox="0 0 24 24" role="img" aria-label="Popular routes" aria-hidden="false"><defs><radialGradient id="popular-star-metallic" cx="42%" cy="34%" r="72%"><stop offset="0%" stopColor="#fff8c2" /><stop offset="28%" stopColor="#f6dc72" /><stop offset="58%" stopColor="#e7b63b" /><stop offset="82%" stopColor="#d4a12d" /><stop offset="100%" stopColor="#b97912" /></radialGradient></defs><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.75a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.879l.882 5.143a.53.53 0 0 1-.771.56l-4.622-2.43a2.123 2.123 0 0 0-1.973 0L6.387 21.01a.53.53 0 0 1-.77-.56l.881-5.143a2.123 2.123 0 0 0-.611-1.879L2.15 9.79a.53.53 0 0 1 .294-.906l5.165-.75a2.123 2.123 0 0 0 1.597-1.16z" fill="url(#popular-star-metallic)" /></svg>}<div><h2 id="features-popular-heading">{sectionTitle}</h2><p>{sectionDescription}</p></div></div>
            <label className="prb-area-search"><Search size={23} /><input type="search" aria-label="Search popular routes preview" placeholder="Search area..." readOnly /></label>
          </div>
        <div
          className={`grid grid-cols-1 ${compact ? compactColumns : "features-popular-grid"} gap-6 lg:gap-8`}
          style={compact ? { columnGap: "0rem", transform: "translateY(-10px)" } : undefined}
        >
          {compact && displayedFeatures.map((feature, index) => (
            !compact && index === 0 ? (
              <div key="bangkok-airports" className="features-detail-card prb-route-frame prb-route-frame-light-trial p-5">
                <button type="button" className="prb-route-card prb-route-card-light-trial prb-route-card-short-trial prb-route-card-gold-frame">
                </button>
              </div>
            ) : !compact && index === 1 ? (
              <div key="bangkok-pattaya" className="features-detail-card prb-route-frame prb-route-frame-light-trial p-5">
                <button type="button" className="prb-route-card prb-route-card-light-trial prb-route-card-short-trial prb-route-card-gold-frame">
                </button>
              </div>
            ) : (
            <div
              key={`${feature.title}-${index}`}
              className={`bg-secondary rounded-lg text-center group ${compact ? `vehicle-coverage-card border-2 ${compactCardWidth} justify-self-center p-3 !border-[#c9a55b] transition-[border-color,box-shadow] hover:!border-[#f5e6a8]` : "border border-primary-foreground/20 transition-colors hover:border-primary-foreground/40 p-5"}`}
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={feature.image}
                  alt={feature.alt}
                  loading="lazy"
                  className={`w-full group-hover:scale-105 transition-transform duration-500 ${compact ? "h-auto object-contain" : "h-40 md:h-44 object-cover"}`}
                />
              </div>
              {compact ? (
                <div className="mt-3 text-left">
                  <h4 className="font-heading font-bold text-secondary-foreground text-base md:text-lg pl-2">
                    {feature.title}
                  </h4>
                  <p className="text-secondary-foreground/80 text-xs md:text-sm mt-1 pl-2">
                    {feature.model}
                  </p>
                  <p className="inline-block rounded-full bg-secondary text-secondary-foreground/90 text-xs font-semibold px-2 py-1 mt-2">
                    Recommended capacity
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-secondary-foreground/80 text-xs md:text-sm mt-2 pl-2">
                    <span><strong className="text-secondary-foreground">{feature.passengers}</strong> passengers</span>
                    <span><strong className="text-secondary-foreground">{feature.smallBags}</strong> small bags</span>
                    <span><strong className="text-secondary-foreground">{feature.largeBags}</strong> large bags</span>
                  </div>
                </div>
              ) : (
                <>
                  <h4 className="font-heading font-bold text-secondary-foreground text-lg md:text-xl mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-secondary-foreground/80 text-sm md:text-base mb-4">
                    {feature.desc}
                  </p>
                </>
              )}
            </div>)
          ))}
        </div>
          <div className="features-browse-comparison-grid" aria-label="Browse card comparison">
            <button type="button" className="prb-area-card features-browse-moved-card features-browse-airport-card">
              <img src="/pricing-reference/airport-card-218x100.webp" alt="Bangkok to Suvarnabhumi and Don Mueang airports" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Suvarnabhumi (BKK)</span><span>Don Mueang (DMK)</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration features-browse-airport-duration"><Clock3 size={14} />≈ 1–1.5 hrs</span><strong>{typeof airportPrice === "number" ? `฿${airportPrice.toLocaleString("en-US")}` : airportPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src="/pricing-reference/pattaya-home-card.webp" alt="Bangkok to Pattaya" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> Pattaya</h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>{typeof pattayaPrice === "number" ? `฿${pattayaPrice.toLocaleString("en-US")}` : pattayaPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src="/pricing-reference/ban-phe-home.webp" alt="Bangkok to Ban Phe Pier" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Ban Phe Pier</span><span>(Koh Samet)</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3 hrs</span><strong>{typeof banPhePrice === "number" ? `฿${banPhePrice.toLocaleString("en-US")}` : banPhePrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button
              type="button"
              className="prb-area-card features-browse-moved-card"
              aria-hidden={hideHuaHinCard || undefined}
              tabIndex={hideHuaHinCard ? -1 : undefined}
              style={hideHuaHinCard ? { visibility: "hidden", pointerEvents: "none" } : undefined}
            >
              <img src="/pricing-reference/hua-hin-home.webp" alt="Bangkok to Hua Hin" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> Hua Hin</h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>{typeof huaHinPrice === "number" ? `฿${huaHinPrice.toLocaleString("en-US")}` : huaHinPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src="/all-routes-assets/new-routes/AerialViewofTropicalFerryTerminal.webp" alt="Aerial view of Ao Thammachat Pier in Trat" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
              <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Ao Thammachat Pier</span><span>(Koh Chang)</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 6 hrs</span><strong>{typeof kohChangPrice === "number" ? `฿${kohChangPrice.toLocaleString("en-US")}` : kohChangPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src={showUtapaoCard ? "/all-routes-assets/new-routes/EnlightenedPavilionOverReflectiveWaters.webp" : "/pricing-reference/amphawa-home.webp"} alt={showUtapaoCard ? "Enlightened Pavilion over reflective waters" : "Bangkok to Amphawa Floating Market"} width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                {showUtapaoCard ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Ancient City</span><span>(Muang Boran)</span></span></h3> : <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Amphawa</span><span>Floating Market</span></span></h3>}
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />{showUtapaoCard ? "≈ 1.5 hrs" : "≈ 2 hrs"}</span><strong>{showUtapaoCard ? "฿2,800" : (typeof amphawaPrice === "number" ? `฿${amphawaPrice.toLocaleString("en-US")}` : amphawaPrice)}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src={showUtapaoCard ? "/all-routes-assets/new-routes/KohKretRiversideTempleandFerry.webp" : "/pricing-reference/ayutthaya-home.webp"} alt={showUtapaoCard ? "Koh Kret riverside temple and ferry" : "Bangkok to Ayutthaya"} width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> {showUtapaoCard ? "Koh Kret" : "Ayutthaya"}</h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 1.5 hrs</span><strong>{showUtapaoCard ? "฿2,400" : (typeof ayutthayaPrice === "number" ? `฿${ayutthayaPrice.toLocaleString("en-US")}` : ayutthayaPrice)}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button
              type="button"
              className="prb-area-card features-browse-moved-card"
              aria-hidden={hideRiverKwaiCard || undefined}
              tabIndex={hideRiverKwaiCard ? -1 : undefined}
              style={hideRiverKwaiCard ? { visibility: "hidden", pointerEvents: "none" } : undefined}
            >
              <img src="/pricing-reference/river-kwai-home.webp" alt="Bangkok to River Kwai, Kanchanaburi" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> River Kwai</h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>{typeof riverKwaiPrice === "number" ? `฿${riverKwaiPrice.toLocaleString("en-US")}` : riverKwaiPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src={phuketCardImage ?? "/pricing-reference/phuket-home.webp"} alt={phuketCardAlt ?? "Bangkok to Phuket Old Town"} width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className={phuketCardTitle ? "prb-airport-heading" : "prb-pattaya-heading"}>
                  {phuketCardTitle === "Patong / Karon / Kata Beach" ? <>
                    <span className="prb-airport-origin">Bangkok ⇄</span>
                    <span className="prb-airport-destinations"><span>Patong / Karon</span><span>Kata Beach</span></span>
                  </> : <>Bangkok <span>⇄</span> {phuketCardTitle ?? "Phuket"}</>}
                </h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>{typeof phuketPrice === "number" ? `฿${phuketPrice.toLocaleString("en-US")}` : phuketPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card">
              <img src="/pricing-reference/maeklong-damnoen-home.webp" alt="Bangkok ⇄ Maeklong Railway Market & Damnoen Saduak Floating Market" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading prb-market-heading"><span className="prb-airport-origin">Bangkok</span><span className="prb-airport-destinations"><span>Maeklong Railway Market</span><span className="prb-market-arrow">⇄</span><span>Damnoen Saduak Floating Market</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2 hrs</span><strong>{typeof maeklongDamnoenPrice === "number" ? `฿${maeklongDamnoenPrice.toLocaleString("en-US")}` : maeklongDamnoenPrice}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            {showUtapaoCard && <button type="button" className="prb-area-card features-browse-moved-card features-browse-bottom-aligned-card features-browse-airport-card">
              <img src="/pricing-reference/U-TapaoInternationalAirportTerminal.webp" alt="Bangkok to U-Tapao Airport" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> U-Tapao Airport</h3>
                <div className="prb-route-card-bottom"><span className="prb-duration features-browse-airport-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>฿3,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>}
            {showUtapaoCard && allRoutesCards.map((card, index) => <button key={card.title} type="button" className={`prb-area-card features-browse-moved-card features-browse-new-route-card features-browse-new-route-card-${index + 1}${card.title === "Bangkok ⇄ Wat Sothon Temple" || card.title === "Bangkok ⇄ Amphawa Floating Market" || card.title === "Bangkok ⇄ Mahachai Seafood Market" ? " features-browse-amphawa-card" : ""}${card.title === "Bangkok ⇄ Chanthaburi" ? " all-routes-chanthaburi-card features-browse-bottom-aligned-card" : ""}${card.title === "Bangkok ⇄ Laem Sok Pier Koh Kood & Koh Mak" ? " all-routes-laem-sok-card" : ""}${card.title === "Bangkok ⇄ Bangsaen Beach (Chonburi)" ? " all-routes-bangsaen-card" : ""}${card.title === "Bangkok ⇄ Laem Chabang Cruise Port (Chonburi)" ? " all-routes-laem-chabang-card" : ""}${card.title === "Bangkok ⇄ Samae San (Chonburi)" ? " all-routes-samae-san-card" : ""}${card.title === "Bangkok ⇄ Ocean Marina Yacht Club (Na Jomtien)" ? " all-routes-ocean-marina-card" : ""}`}>
              <img src={card.image} alt={card.alt} width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                {card.title === "Bangkok ⇄ Wat Sothon Temple" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Wat Sothon</span><span>Temple</span></span></h3> : card.title === "Bangkok ⇄ Amphawa Floating Market" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Amphawa</span><span>Floating Market</span></span></h3> : card.title === "Bangkok ⇄ Mahachai Seafood Market" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Mahachai</span><span>Seafood Market</span></span></h3> : card.title === "Bangkok ⇄ Suan Phueng, Ratchaburi" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Suan Phueng</span><span>(Ratchaburi)</span></span></h3> : card.title === "Bangkok ⇄ Laem Sok Pier Koh Kood & Koh Mak" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Laem Sok Pier</span><span>(Koh Kood & Koh Mak)</span></span></h3> : card.title === "Bangkok ⇄ Bangsaen Beach (Chonburi)" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Bangsaen Beach</span><span>(Chonburi)</span></span></h3> : card.title === "Bangkok ⇄ Laem Chabang Cruise Port (Chonburi)" ? <h3 className="prb-airport-heading all-routes-laem-chabang-wide-heading"><span className="prb-airport-origin">Bangkok</span><span className="prb-airport-origin all-routes-laem-chabang-direction">⇄</span><span className="prb-airport-destinations"><span>Laem Chabang Cruise Port</span><span>(Chonburi)</span></span></h3> : card.title === "Bangkok ⇄ Samae San (Chonburi)" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Samae San</span><span>(Chonburi)</span></span></h3> : card.title === "Bangkok ⇄ Ocean Marina Yacht Club (Na Jomtien)" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Ocean Marina Yacht Club</span><span>(Na Jomtien)</span></span></h3> : card.title === "Bangkok ⇄ Nong Nooch Garden (Na Jomtien)" ? <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Nong Nooch Garden</span><span>(Na Jomtien)</span></span></h3> : <h3 className="prb-pattaya-heading">{card.title}</h3>}
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />{card.detail}</span><strong>{card.price}</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>)}
          </div>
          {showAllRoutesButton && <div className="prb-all-routes"><button type="button" onClick={() => navigate("/all-routes")} className="prb-view-button prb-view-outline">View All Routes <ArrowRight size={21} /></button></div>}
        </section>
      </div>
    </section>
  );
};

export default Features;
