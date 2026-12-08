import type { ReactNode } from "react";
import "./all-routes-region-links.css";

const regions = [
  "Airport Transfer",
  "Bangkok",
  "Central Region",
  "The North of Thailand",
  "The Northeast of Thailand",
  "The East of Thailand",
  "The South of Thailand",
  "The West of Thailand",
];

const RegionPin = () => <img className="all-routes-region-pin" src="/all-routes-assets/location1-gold.png" alt="" aria-hidden="true" />;

const AllRoutesRegionLinks = ({ bangkokCards }: { bangkokCards: ReactNode }) => (
  <section className="all-routes-region-links" aria-label="Route regions">
    {regions.map((region) => (
      <div className="all-routes-region-link" key={region}>
        <RegionPin />
        <span id={region === "Bangkok" ? "all-routes-bangkok-heading" : undefined}>{region}</span>
        {region === "Bangkok" && bangkokCards}
      </div>
    ))}
  </section>
);

export default AllRoutesRegionLinks;
