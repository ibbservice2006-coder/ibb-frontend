import { useLayoutEffect, useRef, type ReactNode } from "react";
import "./all-routes-region-links.css";

const CENTRAL_REGION = "Central Region";
const NORTH_REGION = "The North of Thailand";

const regions = [
  "Airport Transfer",
  "Bangkok",
  CENTRAL_REGION,
  "The North of Thailand",
  "The Northeast of Thailand",
  "The East of Thailand",
  "The South of Thailand",
  "The West of Thailand",
];

const RegionPin = () => <img className="all-routes-region-pin" src="/all-routes-assets/location1-gold.png" alt="" aria-hidden="true" />;

const AllRoutesRegionLinks = ({ bangkokCards }: { bangkokCards: ReactNode }) => {
  const centralRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const heading = centralRef.current;
    const coverage = heading?.closest<HTMLElement>(".all-routes-coverage-section");
    if (!heading || !coverage) return;

      let shift = 0;
      const avoidCards = () => {
      const { left, right, top, height } = heading.getBoundingClientRect();
      const desiredTop = top - shift;
      let nextTop = desiredTop;
      const blockers = [...coverage.querySelectorAll(".features-browse-moved-card")]
        .filter((card) => !card.classList.contains("all-routes-central-card"))
        .map((card) => card.getBoundingClientRect())
        .filter((card) => card.right > left && card.left < right)
        .sort((a, b) => a.top - b.top);

      for (const card of blockers) {
        if (nextTop + height > card.top && nextTop < card.bottom + 8) {
          nextTop = card.bottom + 8;
        }
      }

      const nextShift = nextTop - desiredTop;
      if (Math.abs(nextShift - shift) < 0.01) return;
      shift = nextShift;
      heading.style.setProperty("--route-central-clearance", `${shift}px`);
    };

    const resize = new ResizeObserver(avoidCards);
    resize.observe(coverage);
    resize.observe(heading);
    const search = new MutationObserver(avoidCards);
    search.observe(coverage, { subtree: true, attributeFilter: ["data-all-routes-search-result"] });
    avoidCards();

    return () => {
      resize.disconnect();
      search.disconnect();
      heading.style.removeProperty("--route-central-clearance");
    };
  }, []);

  return (
    <>
      <section className="all-routes-region-links" aria-label="Route regions">
        {regions.map((region) => region === CENTRAL_REGION ? (
          <div className="all-routes-central-slot" key={region} aria-hidden="true" />
        ) : region === NORTH_REGION ? (
          <div className="all-routes-north-slot" key={region} aria-hidden="true" />
        ) : (
          <div className="all-routes-region-link" key={region}>
            <RegionPin />
            <span id={region === "Bangkok" ? "all-routes-bangkok-heading" : undefined}>{region}</span>
            {region === "Bangkok" && bangkokCards}
          </div>
        ))}
      </section>
      <div ref={centralRef} className="all-routes-central-heading">
        <RegionPin />
        <span>{CENTRAL_REGION}</span>
      </div>
      <div className="all-routes-north-heading">
        <RegionPin />
        <span>{NORTH_REGION}</span>
      </div>
    </>
  );
};

export default AllRoutesRegionLinks;
