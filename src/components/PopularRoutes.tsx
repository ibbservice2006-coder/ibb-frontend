import { ArrowRight, Clock3, ChevronRight, MapPin, Star } from 'lucide-react';
import { allTables } from '@/data/pricingDataComplete';
import './pricing/pricing-reference-body.css';

type VehicleType = 'car' | 'van' | 'bus';

interface Props {
  vehicle?: VehicleType;
  formatPrice?: (price: number | string) => string;
}

interface PopularRoute {
  destination: string;
  priceDestination: string;
  image: string;
  province?: string;
  duration?: string;
  airports?: string[];
  previewPrice?: number;
}

const popularRoutes: PopularRoute[] = [
  { destination: 'Airports', priceDestination: 'Bangkok - Suvarnabhumi Airport', image: 'airport-card-218x100.png', airports: ['Suvarnabhumi (BKK)', 'Don Mueang (DMK)'] },
  { destination: 'Pattaya', priceDestination: 'Bangkok - Pattaya', image: 'new-pattaya.jpg', duration: '≈ 2 hrs' },
  { destination: 'Ban Phe', priceDestination: 'Bangkok - Ban Phe', image: 'new-ban-phe.jpg', province: 'Rayong', previewPrice: 3200 },
  { destination: 'Hua Hin', priceDestination: 'Bangkok - Hua Hin', image: 'new-hua-hin.jpg', duration: '≈ 2.5 hrs' },
  { destination: 'Koh Chang', priceDestination: 'Bangkok - Koh Chang', image: 'new-koh-chang.jpg', province: 'Trat' },
  { destination: 'Khao Yai', priceDestination: 'Bangkok - Khao Yai', image: 'new-khao-yai.jpg' },
  { destination: 'Ayutthaya', priceDestination: 'Bangkok - Ayutthaya', image: 'new-ayutthaya.jpg' },
  { destination: 'River Kwai', priceDestination: 'Bangkok - Kanchanaburi', image: 'new-river-kwai.jpg', province: 'Kanchanaburi' },
];

const photo = (name: string) => `/pricing-reference/${name}`;

export default function PopularRoutes({ vehicle = 'car', formatPrice }: Props) {
  const rows = allTables.flatMap(table => table.data[vehicle]);
  const displayPrice = (price: number | string) => formatPrice ? formatPrice(price) : typeof price === 'number' ? `฿${price.toLocaleString('en-US')}` : price;

  return (
    <div className="pricing-reference-body translate-y-[250px]">
      <section className="pt-6 md:pt-8 pb-12 md:pb-16 prb-route-frames-area prb-home-route-area" aria-labelledby="prb-popular-heading">
        <div className="prb-route-panel-frame" aria-hidden="true" />
        <div className="container mx-auto px-4">
          <div className="prb-route-heading-inside">
            <div className="prb-section-heading">
              <div className="prb-heading-group"><Star className="prb-section-icon prb-star" size={40} fill="currentColor" /><div><h2 id="prb-popular-heading">Popular Routes</h2><p>Most requested routes with fixed prices.</p></div></div>
              <button type="button" className="prb-view-button prb-view-soft">View All Routes <ArrowRight size={20} /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 prb-route-frames-grid">
            {popularRoutes.map((route, index) => {
              const priceRow = rows.find(row => row.destination === route.priceDestination);
              const price = route.previewPrice ?? priceRow?.standard ?? 'N/A';
              const detail = route.duration ?? priceRow?.distance;
              const DetailIcon = route.duration ? Clock3 : MapPin;
              return <div key={route.destination} className="prb-route-frame prb-route-frame-light-trial p-5">
                <button type="button" className={`prb-route-card prb-route-card-light-trial${index === 0 ? ' prb-route-card-short-trial' : ''}`}>
                  <img src={photo(route.image)} alt={`${route.destination} route destination`} width="264" height="110" />
                  <div className="prb-route-card-info">
                    {route.airports ? (
                      <h3 className="prb-airport-heading">
                        <span className="prb-airport-origin">Bangkok ⇄</span>
                        <span className="prb-airport-destinations">{route.airports.map(airport => <span key={airport}>{airport}</span>)}</span>
                      </h3>
                    ) : (
                      <h3>Bangkok <span>⇄</span> {route.destination}{route.province && <> <small className="prb-route-province">({route.province})</small></>}</h3>
                    )}
                    <div className="prb-route-card-bottom">
                      {!route.airports && detail && <span className="prb-duration"><DetailIcon size={14} />{detail}</span>}
                      <strong>{displayPrice(price)}</strong>
                      <span className="prb-card-arrow"><ChevronRight size={20} /></span>
                    </div>
                  </div>
                </button>
              </div>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
