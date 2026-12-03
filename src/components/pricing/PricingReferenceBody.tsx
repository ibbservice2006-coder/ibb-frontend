import { useState, type ReactNode } from 'react';
import { ArrowRight, Bus as VanIcon, BusFront, CarFront, ChevronRight, Clock3, Headphones, MapPin, Search, ShieldCheck, Star } from 'lucide-react';
import { allTables } from '@/data/pricingDataComplete';
import './pricing-reference-body.css';

type VehicleType = 'car' | 'van' | 'bus';
interface Props {
  vehicle: VehicleType;
  onVehicleChange: (vehicle: VehicleType) => void;
  formatPrice: (price: number | string) => string;
  currency: string;
  onCurrencyChange: (currency: string) => void;
  originalTables: ReactNode;
}

const areas = [
  { name: 'Bangkok', image: 'bangkok' },
  { name: 'Pattaya', image: 'pattaya' },
  { name: 'Hua Hin', image: 'hua-hin' },
  { name: 'Phuket', image: 'phuket' },
  { name: 'Samui', image: 'samui' },
  { name: 'Chiang Mai', image: 'chiang-mai' },
  { name: 'Kanchanaburi', image: 'kanchanaburi' },
  { name: 'Khao Yai', image: 'khao-yai' },
  { name: 'Ayutthaya', image: 'ayutthaya' },
  { name: 'Sukhothai', image: 'sukhothai' },
];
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
const vehicleMenu = [
  { id: 'car' as const, label: 'Car', Icon: CarFront },
  { id: 'van' as const, label: 'Van', Icon: VanIcon },
  { id: 'bus' as const, label: 'Bus', Icon: BusFront },
];
const vehicleSubtypes: Record<VehicleType, string[]> = {
  car: ['Standard Sedan', 'Executive Sedan', 'EV Sedan', 'SUV', 'Premium', 'Luxury'],
  van: ['Standard Van', 'Executive Van', 'Premium MPV', 'Luxury MPV'],
  bus: ['Minibus', 'Medium Bus'],
};
const photo = (name: string) => `/pricing-reference/${name.includes('.') ? name : `${name}.webp`}`;

// Visual-only sandbox preview. Controls intentionally have no booking/search/catalog actions.
export default function PricingReferenceBody({ vehicle, onVehicleChange, formatPrice }: Props) {
  const [selectedSubtypes, setSelectedSubtypes] = useState<Record<VehicleType, string>>({
    car: 'Standard Sedan',
    van: 'Standard Van',
    bus: 'Minibus',
  });
  const rows = allTables.flatMap(table => table.data[vehicle]);
  const transferCount = allTables.filter(table => !['hourly', 'period'].includes(table.id)).reduce((count, table) => count + table.data[vehicle].length, 0);
  return (
    <main className="pricing-reference-body flex-1">
      <div className="prb-content prb-vehicle-content">
        <div className="prb-vehicle-controls">
          <div className="prb-vehicle-selector" role="group" aria-label="Vehicle category preview">
            {vehicleMenu.map(({ id, label, Icon }) => <button type="button" key={id} onClick={() => onVehicleChange(id)} className={vehicle === id ? 'is-active' : ''} aria-pressed={vehicle === id}><Icon size={29} strokeWidth={2.2} /><span>{label}</span></button>)}
          </div>
          <div className="prb-subtype-selector" role="group" aria-label={`${vehicle} subtypes`}>
            {vehicleSubtypes[vehicle].map(subtype => (
              <button
                type="button"
                key={subtype}
                className={selectedSubtypes[vehicle] === subtype ? 'is-active' : ''}
                aria-pressed={selectedSubtypes[vehicle] === subtype}
                onClick={() => setSelectedSubtypes(current => ({ ...current, [vehicle]: subtype }))}
              >
                {subtype}
              </button>
            ))}
          </div>
        </div>
      </div>
      <section className="bg-secondary pt-12 md:pt-14 pb-8 md:pb-10 prb-popular-spacer" aria-hidden="true" />
      <section className="bg-secondary pt-6 md:pt-8 pb-12 md:pb-16 prb-route-frames-area" aria-labelledby="prb-popular-heading">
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
                      <strong>{formatPrice(price)}</strong>
                      <span className="prb-card-arrow"><ChevronRight size={20} /></span>
                    </div>
                  </div>
                </button>
              </div>;
            })}
          </div>
        </div>
      </section>
      <div className="prb-content prb-area-content">
        <section className="prb-areas" aria-labelledby="prb-areas-heading">
          <div className="prb-section-heading">
            <div className="prb-heading-group"><MapPin className="prb-section-icon" size={42} fill="currentColor" /><div><h2 id="prb-areas-heading">Browse by Area</h2><p>Select your pickup and drop-off areas to see the price.</p></div></div>
            <label className="prb-area-search"><Search size={23} /><input type="search" aria-label="Search area preview" placeholder="Search area..." readOnly /></label>
          </div>
          <div className="prb-area-grid">{areas.map(area => <button type="button" key={area.name} className="prb-area-card"><img src={photo(area.image)} alt={area.name} width="215" height="102" loading="lazy" /><span><MapPin size={20} />{area.name}</span></button>)}</div>
          <div className="prb-all-routes"><button type="button" className="prb-view-button prb-view-outline">View All {transferCount} Routes <ArrowRight size={21} /></button></div>
        </section>
        <section className="prb-trust-strip" aria-label="Service benefits">
          <div><ShieldCheck size={43} /><span><strong>Fixed Price</strong><small>No hidden fees</small></span></div>
          <div><Clock3 size={42} /><span><strong>Safe &amp; Reliable</strong><small>Professional drivers</small></span></div>
          <div><Headphones size={43} /><span><strong>24/7 Support</strong><small>Always here to help</small></span></div>
          <div><Star size={43} fill="currentColor" /><span><strong>Premium Service</strong><small>Travel in comfort</small></span></div>
        </section>
      </div>
    </main>
  );
}
