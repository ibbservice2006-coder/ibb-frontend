import { ChevronRight, Clock3 } from "lucide-react";

type PopularRouteCardProps = {
  image: string;
  alt: string;
  title: string;
  duration: string;
  price: string;
  destinationLines?: string[];
  airportDuration?: boolean;
  marketRoute?: boolean;
};

const PopularRouteCard = ({ image, alt, title, duration, price, destinationLines, airportDuration = false, marketRoute = false }: PopularRouteCardProps) => (
  <button type="button" className={`all-route-card prb-area-card features-browse-moved-card${marketRoute ? " market-route-card" : ""}`}>
    <img src={image} alt={alt} width="215" height="102" loading="lazy" />
    <div className="prb-route-card-info features-browse-moved-route-info">
      <h3 className={marketRoute ? "prb-airport-heading prb-market-heading" : destinationLines ? "prb-airport-heading" : "prb-pattaya-heading"}>
        {marketRoute ? (
          <>
            <span className="prb-airport-origin">Bangkok</span>
            <span className="prb-airport-destinations">
              <span>Maeklong Railway Market</span>
              <span className="prb-market-arrow">⇄</span>
              <span>Damnoen Saduak Floating Market</span>
            </span>
          </>
        ) : destinationLines ? (
          <>
            <span className="prb-airport-origin">Bangkok ⇄</span>
          <span className="prb-airport-destinations">
            {destinationLines.map((line) => <span key={line}>{line}</span>)}
          </span>
          </>
        ) : <>Bangkok <span>⇄</span> {title}</>}
      </h3>
      <div className="prb-route-card-bottom">
        <span className={`prb-duration${airportDuration ? " features-browse-airport-duration" : ""}`}><Clock3 size={14} />{duration}</span>
        <strong>{price}</strong>
        <span className="prb-card-arrow"><ChevronRight size={20} /></span>
      </div>
    </div>
  </button>
);

export default PopularRouteCard;
