import { useMemo, useState } from "react";
import { ArrowLeftRight, CalendarDays, ChevronDown, CircleDollarSign, Clock3, CreditCard, MessageCircle, Route, Star, Tag } from "lucide-react";
import { useLevel2Language } from "@/hooks/useLevel2Language";

const routeOptions = ["Suvarnabhumi Airport (BKK)", "Don Mueang Airport (DMK)", "Bangkok City", "Pattaya"];
const vehicleOptions = [
  { id: "sedan", name: "Sedan", detail: "3 pax · 2 bags", price: "฿1,100" },
  { id: "suv", name: "SUV", detail: "5 pax · 4 bags", price: "฿1,500" },
  { id: "van", name: "Van", detail: "7 pax · 5 bags", price: "฿2,000" },
];

const Hero = () => {
  const { t } = useLevel2Language();
  const [from, setFrom] = useState(routeOptions[0]);
  const [to, setTo] = useState("Bangkok City");
  const [vehicle, setVehicle] = useState("sedan");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const selectedVehicle = vehicleOptions.find((item) => item.id === vehicle) ?? vehicleOptions[0];

  return (
    <section
      id="home"
      className="relative h-[380px] flex items-center justify-center overflow-hidden sm:h-[460px] lg:h-[540px]"
    >
      <img
        src="/seo/ibb-hero-uniform-overlay-1.webp"
        alt="Suvarnabhumi Airport shuttle service"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[center_100%]"
      />

      <div className="absolute z-10 left-[3%] right-4 top-[28%] max-w-4xl -translate-y-[37px] text-left sm:right-auto">
        <h1 data-hero-title="trusted-premium" className="font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl md:text-4xl lg:text-[40px] [text-shadow:0_4px_20px_rgba(0,0,0,0.6),0_2px_8px_rgba(0,0,0,0.5)]">
          <span className="text-[#d5bd77]">Trusted Premium </span>
          <span className="text-[#d5bd77]">Shuttle Service</span>
        </h1>
        <p className="mt-2 text-base text-[#ffffff] sm:text-xl [text-shadow:0_2px_8px_rgba(0,0,0,0.55)]">
          Comfortable and Reliable Travel Experience
        </p>
        <div className="mt-4 flex max-w-[760px] translate-y-[14px] flex-col gap-y-1.5 text-[13px] font-semibold text-[#ffffff] sm:flex-row sm:flex-wrap sm:gap-x-1 sm:text-sm">
          <span className="inline-flex items-center justify-start gap-1.5 rounded-full border border-[#d5bd77]/35 bg-[#0e3b30]/75 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,.18)] backdrop-blur-[2px]"><CircleDollarSign className="h-3.5 w-3.5 text-[#f0c94a]" /> Price is per vehicle</span>
          <span className="inline-flex h-[46px] items-center justify-start gap-1.5 rounded-full border border-[#d5bd77]/35 bg-[#0e3b30]/75 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,.18)] backdrop-blur-[2px]"><Route className="h-3.5 w-3.5 text-[#f0c94a]" /> Expressway tolls included</span>
          <span className="inline-flex items-center justify-start gap-1.5 rounded-full border border-[#d5bd77]/35 bg-[#0e3b30]/75 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,.18)] backdrop-blur-[2px]"><MessageCircle className="h-3.5 w-3.5 text-[#f0c94a]" /> 24/7 customer service on WhatsApp</span>
          <span className="inline-flex items-center justify-start gap-1.5 rounded-full border border-[#d5bd77]/35 bg-[#0e3b30]/75 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,.18)] backdrop-blur-[2px]"><CreditCard className="h-3.5 w-3.5 text-[#f0c94a]" /> Pay the driver in cash</span>
          <span className="inline-flex items-center justify-start gap-1.5 rounded-full border border-[#d5bd77]/35 bg-[#0e3b30]/75 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,.18)] backdrop-blur-[2px]"><Clock3 className="h-3.5 w-3.5 text-[#f0c94a]" /> 60 min free airport wait</span>
          <span className="inline-flex items-center justify-start gap-1.5 rounded-full border border-[#d5bd77]/35 bg-[#0e3b30]/75 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,.18)] backdrop-blur-[2px]"><Tag className="h-3.5 w-3.5 text-[#f0c94a]" /> Free cancellation to 24 h before</span>
        </div>
        <div className="mt-5 flex translate-y-[28px] items-center gap-2 text-xs font-semibold text-[#ffffff] [text-shadow:0_2px_8px_rgba(0,0,0,.55)] sm:text-sm">
          <span className="flex gap-0.5 text-[#f0c94a]" aria-label="5 star rating"><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /></span>
          <span>Rated 5.0 on</span><strong>Google</strong><span>·</span><strong>Tripadvisor</strong>
        </div>
      </div>

      <div className="absolute right-[2%] top-[calc(48%+5px)] z-10 hidden min-h-[500px] w-[480px] max-w-[calc(100vw-2rem)] -translate-y-1/2 rounded-2xl bg-white p-5 text-[#123d32] shadow-[0_18px_45px_rgba(0,0,0,.3)] lg:block">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold">Get your fixed fare</h2>
            <p className="mt-0.5 text-xs font-semibold text-[#2d765c]">No payment now</p>
          </div>
          <span className="rounded-full bg-[#f4efdf] px-2.5 py-1 text-[10px] font-bold text-[#8b6d2f]">Per vehicle</span>
        </div>

        <div className="mt-3 grid grid-cols-3 rounded-lg bg-[#f5f7f6] p-1 text-xs font-bold">
          <span className="rounded-md bg-[#0e3b30] px-2 py-2 text-center text-white">From airport</span>
          <span className="px-2 py-2 text-center text-slate-600">To airport</span>
          <span className="px-2 py-2 text-center text-slate-600">City to city</span>
        </div>

        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <label className="min-w-0 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            From
            <span className="relative mt-1 block">
              <select value={from} onChange={(event) => setFrom(event.target.value)} className="h-11 w-full appearance-none truncate rounded-lg border border-slate-200 bg-white px-3 pr-7 text-xs font-semibold text-slate-800 outline-none focus:border-[#2d765c]">
                {routeOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-3.5 h-3.5 w-3.5 text-slate-500" />
            </span>
          </label>
          <button type="button" aria-label="Swap locations" onClick={() => { setFrom(to); setTo(from); }} className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#0d4a3b]">
            <ArrowLeftRight className="h-4 w-4" />
          </button>
          <label className="min-w-0 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            To
            <span className="relative mt-1 block">
              <select value={to} onChange={(event) => setTo(event.target.value)} className="h-11 w-full appearance-none truncate rounded-lg border border-slate-200 bg-white px-3 pr-7 text-xs font-semibold text-slate-800 outline-none focus:border-[#2d765c]">
                {routeOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-3.5 h-3.5 w-3.5 text-slate-500" />
            </span>
          </label>
        </div>

        <div className="mt-3 text-[10px] font-bold uppercase tracking-wide text-slate-500">Vehicle</div>
        <div className="mt-1 grid grid-cols-3 gap-1.5">
          {vehicleOptions.map((item) => (
            <button key={item.id} type="button" onClick={() => setVehicle(item.id)} className={`before:hidden !bg-white rounded-lg border px-2 py-2 text-left ${vehicle === item.id ? "border-2 border-[#0e3b30] ring-2 ring-[#0e3b30]/20" : "border-slate-200"}`}>
              <span className="block text-xs font-bold text-[#123d32]">{item.name}</span>
              <span className="mt-1 block text-[10px] text-slate-500">{item.detail}</span>
              <span className="mt-1 block text-sm font-extrabold text-[#0b5943]">{item.price}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
            <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" /> Date</span>
            <input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-2 text-xs font-semibold text-slate-800 outline-none focus:border-[#2d765c]" />
          </label>
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
            <span className="flex items-center gap-1"><Clock3 className="h-3 w-3" /> Pickup time</span>
            <input type="time" value={time} onChange={(event) => setTime(event.target.value)} className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-2 text-xs font-semibold text-slate-800 outline-none focus:border-[#2d765c]" />
          </label>
        </div>

        <button type="button" onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })} className="mt-3 h-11 w-full rounded-lg bg-[#0e3b30] text-sm font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_3px_0_#06231d]">
          Book now · {selectedVehicle.price}
        </button>
        <p className="mt-2 text-center text-[10px] text-slate-500"><strong className="text-[#2d765c]">Nothing to pay when you book.</strong> Confirmation by WhatsApp or email.</p>
      </div>

    </section>
  );
};

export default Hero;
