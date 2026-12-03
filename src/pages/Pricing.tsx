import { useState, useCallback, startTransition, memo, Component, ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import PublicNavigation from "@/components/PublicNavigation";
import Footer from "@/components/Footer";
import StaticPricingAccordion from "@/components/pricing/StaticPricingAccordion";
import PricingReferenceBody from "@/components/pricing/PricingReferenceBody";

import { allTables, currencies, PriceRow } from "@/data/pricingDataComplete";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Plane, Building2, Compass, Palmtree, Mountain, TreePine,
  Wheat, Clock, Calendar, LucideIcon
} from "lucide-react";
import { useLevel2Language } from "@/hooks/useLevel2Language";
import { useCurrencyConverter } from "@/hooks/useCurrencyConverter";
import { localizePricingRow, pricingTableTitle } from "@/lib/pricing-localization";

// Error Boundary for Pricing Table
class PricingErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[PricingErrorBoundary] Caught:", error, info.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center py-12">
          <p className="text-[#bfa15b] text-lg mb-2">⚠️ Pricing table encountered an error</p>
          <p className="text-[#bfa15b]/60 text-sm mb-4">{this.state.error?.message}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================
// PRICING PAGE - Level 1+2+3
// L1: Pure Static UI Shell (English, THB)
// L2: Silent Language swap after bootstrap
// L3: Currency conversion engine
// ============================================

type VehicleType = "car" | "van" | "bus";

const routeIcons: Record<string, LucideIcon> = {
  airport: Plane, central: Building2, east: Compass, south: Palmtree,
  west: Mountain, north: TreePine, northeast: Wheat, hourly: Clock, period: Calendar,
};

// Static table renderers with dynamic price formatting
const renderCarTable = (data: PriceRow[], title: string, t: (key: string, fb: string) => string, formatPrice: (price: number | string) => string) => (
  <div className="mb-6">
    <p style={{ fontSize: '23px', fontWeight: 'bold', color: '#bfa15b' }} className="mb-2">
      {title}
    </p>
    <table className="w-full" style={{ borderCollapse: 'collapse', fontFamily: 'Open Sans, sans-serif' }}>
      <thead>
        <tr>
          <th rowSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.distance', 'Distance')}</th>
          <th rowSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.route', 'Route')}</th>
          <th colSpan={4} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.carSuv', 'Car & SUV')}</th>
          <th colSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.limousine', 'Limousine')}</th>
        </tr>
        <tr>
          {[
            t('pricingPage.standard', 'Standard'),
            t('pricingPage.executive', 'Executive'),
            t('pricingPage.family', 'Family'),
            t('pricingPage.electric', 'Electric'),
            t('pricingPage.premium', 'Premium'),
            t('pricingPage.luxury', 'Luxury'),
          ].map(h => (
            <th key={h} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {[row.distance, row.destination, formatPrice(row.standard), formatPrice(row.executive), formatPrice(row.family), formatPrice(row.electric), formatPrice(row.premium || "N/A"), formatPrice(row.luxury || "N/A")].map((val, ci) => (
              <td key={ci} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#0e3b30', color: '#bfa15b', padding: '8px', textAlign: 'center' }}>{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const renderVanTable = (data: PriceRow[], title: string, t: (key: string, fb: string) => string, formatPrice: (price: number | string) => string) => (
  <div className="mb-6">
    <p style={{ fontSize: '23px', fontWeight: 'bold', color: '#bfa15b' }} className="mb-2">
      {title}
    </p>
    <table className="w-full" style={{ borderCollapse: 'collapse', fontFamily: 'Open Sans, sans-serif' }}>
      <thead>
        <tr>
          <th rowSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.distance', 'Distance')}</th>
          <th rowSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.route', 'Route')}</th>
          <th colSpan={4} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.mpvVan', 'MPV/Van')}</th>
        </tr>
        <tr>
          {[
            t('pricingPage.standard', 'Standard'),
            t('pricingPage.executive', 'Executive'),
            t('pricingPage.premium', 'Premium'),
            t('pricingPage.luxury', 'Luxury'),
          ].map(h => (
            <th key={h} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {[row.distance, row.destination, formatPrice(row.standard), formatPrice(row.executive), formatPrice(row.family), formatPrice(row.electric)].map((val, ci) => (
              <td key={ci} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#0e3b30', color: '#bfa15b', padding: '8px', textAlign: 'center' }}>{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const renderBusTable = (data: PriceRow[], title: string, t: (key: string, fb: string) => string, formatPrice: (price: number | string) => string) => (
  <div className="mb-6">
    <p style={{ fontSize: '23px', fontWeight: 'bold', color: '#bfa15b' }} className="mb-2">
      {title}
    </p>
    <table className="w-full" style={{ borderCollapse: 'collapse', fontFamily: 'Open Sans, sans-serif' }}>
      <thead>
        <tr>
          <th rowSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.distance', 'Distance')}</th>
          <th rowSpan={2} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.route', 'Route')}</th>
          <th colSpan={3} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{t('pricingPage.busCoach', 'BUS/Coach')}</th>
        </tr>
        <tr>
          {[
            t('pricingPage.minibus', 'Minibus'),
            t('pricingPage.midSized', 'Mid-sized'),
            t('pricingPage.groupBus', 'Group Bus'),
          ].map(h => (
            <th key={h} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#ffffff', color: '#0e3b30', fontSize: '1.2em', padding: '5px', textAlign: 'center' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {[row.distance, row.destination, formatPrice(row.standard), formatPrice(row.executive), formatPrice(row.family)].map((val, ci) => (
              <td key={ci} style={{ border: '2.3px solid #87CEEB', backgroundColor: '#0e3b30', color: '#bfa15b', padding: '8px', textAlign: 'center' }}>{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const PricingTables = memo(({ vehicle, language, t, formatPrice }: {
  vehicle: VehicleType;
  language: string;
  t: (key: string, fallback: string) => string;
  formatPrice: (price: number | string) => string;
}) => (
  <div className="space-y-6">
    {allTables.map((table) => {
      const title = pricingTableTitle(table.id, t);
      const data = table.data[vehicle].map((row) => localizePricingRow(row, table.id, t, language));
      return (
        <div key={table.id}>
          <div className="xl:hidden">
            <StaticPricingAccordion
              data={data}
              title={title}
              t={t}
              vehicleType={vehicle}
              formatPrice={formatPrice}
              icon={routeIcons[table.id]}
            />
          </div>
          <div className="hidden xl:block">
            {vehicle === "car"
              ? renderCarTable(data, title, t, formatPrice)
              : vehicle === "van"
                ? renderVanTable(data, title, t, formatPrice)
                : renderBusTable(data, title, t, formatPrice)}
          </div>
        </div>
      );
    })}
  </div>
));

const PricingPage = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("car");
  const [tableVehicle, setTableVehicle] = useState<VehicleType>("car");
  const { t, language } = useLevel2Language({ translateEnglish: true });
  const { selectedCurrency, setSelectedCurrency, convertPrice } = useCurrencyConverter();

  // Dynamic price formatter — uses currency engine (L3)
  const currencyInfo = currencies.find(c => c.code === selectedCurrency) || currencies[0];
  
  const formatPrice = useCallback((price: number | string): string => {
    if (price === "N/A" || typeof price === "string") return "N/A";
    if (selectedCurrency === "THB") return `฿${price.toLocaleString()}`;
    const converted = convertPrice(price);
    return `${currencyInfo.symbol}${converted.toLocaleString()}`;
  }, [selectedCurrency, convertPrice, currencyInfo]);

  const selectDesktopVehicle = (vehicle: VehicleType) => {
    setSelectedVehicle(vehicle);
    startTransition(() => setTableVehicle(vehicle));
  };

  return (
    <div className="luxury-preview pricing-page-shell min-h-screen flex flex-col">
      <Header matchHomeOnDesktop />
      <PublicNavigation />

      {/* Static Hero */}
      <section
        id="home"
        className="relative h-[329px] xl:h-[250px] flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/seo/TwilightAirportTerminalandFortunerNaturalPlate.png')`,
            backgroundPosition: 'center 76%',
          }}
        />
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="ml-[6%] max-w-[54%] text-left text-white">
            <div className="mb-3 flex items-center gap-4 text-xs sm:text-sm md:text-base font-medium tracking-wide [text-shadow:0_2px_7px_rgba(0,0,0,0.95)]">
              <span className="h-px w-10 bg-[#e5c878] sm:w-14" />
              <span>IBB Shuttle Service</span>
              <span className="h-px w-10 bg-[#e5c878] sm:w-14" />
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[43px] font-semibold leading-tight [text-shadow:0_3px_12px_rgba(0,0,0,0.7)]">
              Trusted Premium <span className="text-[#e5c878]">Shuttle Service</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base md:text-lg text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.7)]">
              Comfortable and Reliable Travel Experience
            </p>
            <Link to={`/${language}/shuttle#booking`} className="mt-5 inline-block">
              <Button variant="cta" size="lg" className="h-11 rounded-full border-0 px-7 text-sm sm:h-12 sm:px-8 sm:text-base">
                Book Now <span className="ml-2 text-lg">→</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={{ backgroundColor: '#0e3b30' }} className="xl:hidden flex-1 px-3 py-3 sm:px-5 sm:py-3">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-center text-xl sm:text-2xl md:text-[2rem] text-[#bfa15b] mb-3 sm:mb-4">
            {t('pricingPage.pageTitle', 'IBB Shuttle Service Price List')}
          </h2>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:justify-between gap-3 sm:gap-0 mb-6 sm:mb-[50px]">
            {/* Original mobile/tablet vehicle selector. */}
            <div className="flex gap-2 xl:hidden">
              {(["car", "van", "bus"] as VehicleType[]).map((vehicle) => (
                <button
                  key={vehicle}
                  onClick={() => {
                    setSelectedVehicle(vehicle);
                    setTableVehicle(vehicle);
                  }}
                  className={cn(
                    "px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base border border-gray-300 rounded transition-transform",
                    selectedVehicle === vehicle
                      ? "bg-[#007BFF] text-[#bfa15b] scale-95"
                      : "bg-white text-gray-800 hover:bg-gray-300"
                  )}
                >
                  {vehicle === "car" ? t('pricing.car', 'Car') : vehicle === "van" ? t('pricing.van', 'Van') : t('pricing.bus', 'Bus')}
                </button>
              ))}
            </div>

            {/* Home's vehicle toggle, retaining Pricing's larger size and existing typography. */}
            <div className="hidden xl:flex gap-2" data-pricing-vehicle-toggle="desktop">
              {(["car", "van", "bus"] as VehicleType[]).map((v) => (
                <button
                  key={v}
                  onClick={() => selectDesktopVehicle(v)}
                  className={cn(
                    "px-4 py-2 rounded-full text-base transition-all border-transparent",
                    selectedVehicle === v
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-card text-muted-foreground hover:bg-card/80 hover:text-foreground border"
                  )}
                >
                  {v === "car" ? t('pricing.car', 'Car') : v === "van" ? t('pricing.van', 'Van') : t('pricing.bus', 'Bus')}
                </button>
              ))}
            </div>

            {/* Currency Selector — functional L3 */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#bfa15b]/70">{t('pricingPage.currency', 'Currency')}:</span>
              <select
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 text-sm sm:text-base border border-gray-300 rounded bg-white text-black"
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code} style={{ color: '#000000' }}>
                    {currency.country} {currency.symbol} {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Route Heading */}
          <h2 className="text-left text-xl sm:text-2xl md:text-[2rem] text-[#bfa15b] mb-3 sm:mb-4 -mt-2 sm:-mt-8 ml-1 sm:ml-2">
            {t('pricingPage.route', 'Route')}
          </h2>

          {/* All Tables */}
          <PricingErrorBoundary>
            <PricingTables vehicle={tableVehicle} language={language} t={t} formatPrice={formatPrice} />
          </PricingErrorBoundary>
        </div>
      </section>

      <div className="hidden xl:block flex-1">
        <PricingReferenceBody
          vehicle={selectedVehicle}
          onVehicleChange={selectDesktopVehicle}
          formatPrice={formatPrice}
          currency={selectedCurrency}
          onCurrencyChange={setSelectedCurrency}
          originalTables={
            <PricingErrorBoundary>
              <PricingTables vehicle={tableVehicle} language={language} t={t} formatPrice={formatPrice} />
            </PricingErrorBoundary>
          }
        />
      </div>

      <Footer />
    </div>
  );
};

export default PricingPage;
