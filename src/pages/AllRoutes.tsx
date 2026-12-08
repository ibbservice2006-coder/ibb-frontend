import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

const SEARCH_LIMIT = 4;
const RESULT_GAP = 14;
const searchWords = (text: string) => text.normalize("NFKC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

function attachRouteSearch(coverage: HTMLElement, status: HTMLParagraphElement) {
  const heading = coverage.querySelector<HTMLElement>(".all-routes-body-offset .prb-section-heading");
  const field = heading?.querySelector<HTMLInputElement>(".prb-area-search input");
  const description = heading?.querySelector<HTMLElement>(".prb-heading-group p");
  const firstRegion = coverage.querySelector<HTMLElement>(".all-routes-region-link");
  const grid = coverage.querySelector<HTMLElement>(".all-routes-body-offset .features-browse-comparison-grid");
  if (!heading || !field || !description || !firstRegion || !grid) return;

  const cards = Array.from(grid.querySelectorAll<HTMLButtonElement>(":scope > .features-browse-moved-card"));
  const originalLabel = field.getAttribute("aria-label");
  const originalReadOnly = field.readOnly;
  field.readOnly = false;
  field.setAttribute("aria-label", "Search routes by area");

  let shown: HTMLButtonElement[] = [];

  const restoreLayout = () => {
    for (const card of shown) {
      delete card.dataset.allRoutesSearchResult;
      card.style.removeProperty("--route-search-scale");
      card.style.removeProperty("--route-search-x");
      card.style.removeProperty("--route-search-y");
    }
    shown = [];
    coverage.style.removeProperty("--route-search-space");
  };

  const setStatus = (message: string, visible = false) => {
    status.classList.toggle("sr-only", !visible);
    if (status.textContent !== message) status.textContent = message;
  };

  const updateResults = () => {
    restoreLayout();
    const query = field.value.trim();
    if (!query) {
      setStatus("");
      return;
    }

    const words = searchWords(query);
    const matching = cards.filter((card) => {
      const titleWords = searchWords(card.querySelector("h3")?.innerText ?? "");
      return words.length > 0 && words.every((word) => titleWords.some((titleWord) => titleWord.startsWith(word)));
    });
    shown = matching.slice(0, SEARCH_LIMIT);

    const row = heading.getBoundingClientRect();
    const left = row.width >= 700 ? description.getBoundingClientRect().left : row.left;
    const top = row.bottom + 16;
    if (shown.length === 0) {
      const section = coverage.getBoundingClientRect();
      status.style.left = `${left - section.left}px`;
      status.style.top = `${top - section.top}px`;
      setStatus("No matching routes found.", true);
      return;
    }

    setStatus(`Showing ${shown.length} of ${matching.length} matching routes.`);
    let x = left;
    let y = top;
    let rowHeight = 0;
    const targets = shown.map((card) => {
      const size = card.getBoundingClientRect();
      const scale = size.width > 0 ? Math.min(1, (row.right - left) / size.width) : 1;
      const width = size.width * scale;
      if (x > left && x + width > row.right) {
        x = left;
        y += rowHeight + RESULT_GAP;
        rowHeight = 0;
      }
      const target = { x, y, scale };
      x += width + RESULT_GAP;
      rowHeight = Math.max(rowHeight, size.height * scale);
      return target;
    });

    // Reserve room only when the results would cover Airport Transfer.
    const extraSpace = Math.max(0, Math.ceil(y + rowHeight + 24 - firstRegion.getBoundingClientRect().top));
    if (extraSpace) coverage.style.setProperty("--route-search-space", `${extraSpace}px`);

    // Keep the original nodes in their grid slots so their card styles and hover still apply.
    shown.forEach((card, i) => {
      card.dataset.allRoutesSearchResult = "";
      card.style.setProperty("--route-search-scale", String(targets[i].scale));
    });
    const current = shown.map((card) => card.getBoundingClientRect());
    shown.forEach((card, i) => {
      card.style.setProperty("--route-search-x", `${targets[i].x - current[i].left}px`);
      card.style.setProperty("--route-search-y", `${targets[i].y - current[i].top}px`);
    });
  };

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !field.value) return;
    event.preventDefault();
    field.value = "";
    updateResults();
  };
  const handleResize = () => { if (shown.length || field.value.trim()) updateResults(); };
  const observer = new ResizeObserver(handleResize);
  observer.observe(heading);
  observer.observe(grid);
  cards.forEach((card) => observer.observe(card));
  field.addEventListener("input", updateResults);
  field.addEventListener("keydown", handleEscape);
  window.addEventListener("resize", handleResize);
  updateResults();

  return () => {
    observer.disconnect();
    field.removeEventListener("input", updateResults);
    field.removeEventListener("keydown", handleEscape);
    window.removeEventListener("resize", handleResize);
    field.readOnly = originalReadOnly;
    if (originalLabel === null) field.removeAttribute("aria-label");
    else field.setAttribute("aria-label", originalLabel);
    restoreLayout();
  };
}

const AllRoutes = () => {
  const location = useLocation();
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("car");
  const coverageRef = useRef<HTMLElement>(null);
  const searchStatusRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (coverageRef.current && searchStatusRef.current) {
      return attachRouteSearch(coverageRef.current, searchStatusRef.current);
    }
  }, []);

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
        <section ref={coverageRef} className="all-routes-coverage-section" aria-label="Route coverage">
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
          <p ref={searchStatusRef} className="all-routes-search-status sr-only" role="status" />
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
