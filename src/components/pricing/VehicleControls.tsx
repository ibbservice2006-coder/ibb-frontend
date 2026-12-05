import { useState } from 'react';
import { Bus as VanIcon, BusFront, CarFront } from 'lucide-react';
import type { VehicleType } from '@/components/Pricing';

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

interface VehicleControlsProps {
  vehicle: VehicleType;
  onVehicleChange: (vehicle: VehicleType) => void;
}

export default function VehicleControls({ vehicle, onVehicleChange }: VehicleControlsProps) {
  const [selectedSubtypes, setSelectedSubtypes] = useState<Record<VehicleType, string>>({
    car: 'Standard Sedan',
    van: 'Standard Van',
    bus: 'Minibus',
  });

  return (
    <div className="prb-vehicle-controls">
      <div className="prb-vehicle-selector" role="group" aria-label="Vehicle category preview">
        {vehicleMenu.map(({ id, label, Icon }) => (
          <button type="button" key={id} onClick={() => onVehicleChange(id)} className={vehicle === id ? 'is-active' : ''} aria-pressed={vehicle === id}>
            <Icon size={29} strokeWidth={2.2} />
            <span>{label}</span>
          </button>
        ))}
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
  );
}
