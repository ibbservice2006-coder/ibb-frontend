import "./all-routes-hero.css";

const AllRoutesHero = () => (
  <section
    id="home"
    className="relative h-[210px] flex items-center justify-center overflow-hidden sm:h-[250px] lg:h-[300px]"
  >
    <img
      src="/all-routes-assets/sunrise-mountain-road-white-suv.webp"
      alt="Suvarnabhumi Airport shuttle service"
      fetchPriority="high"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover object-[center_100%]"
    />
    <div className="all-routes-hero-copy absolute inset-y-0 left-[3%] z-10 flex max-w-[70%] -translate-y-[70px] flex-col justify-center text-left">
      <h1 className="font-heading text-3xl font-bold leading-tight text-white [text-shadow:0_3px_16px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[42px]">
        All Routes
      </h1>
      <p className="all-routes-hero-description mt-1 text-sm !text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.4)] sm:text-base lg:text-lg">
        Explore our fixed-price shuttle routes across Thailand.
      </p>
    </div>
  </section>
);

export default AllRoutesHero;
