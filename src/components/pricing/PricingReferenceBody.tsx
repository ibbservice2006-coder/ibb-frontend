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
