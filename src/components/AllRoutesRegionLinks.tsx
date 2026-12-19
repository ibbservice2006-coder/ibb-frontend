import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ChevronRight, Clock3 } from "lucide-react";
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

const AllRoutesRegionLinks = ({ bangkokCards, northeastCard, southCard, westCard }: { bangkokCards: ReactNode; northeastCard: ReactNode; southCard: ReactNode; westCard: ReactNode }) => {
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
        .filter((card) => !card.classList.contains("all-routes-central-card") && !card.classList.contains("all-routes-patong-clone-card"))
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
          <div className={`all-routes-region-link${["The Northeast of Thailand", "The South of Thailand", "The West of Thailand"].includes(region) ? " all-routes-below-northeast-marker" : ""}${region === "The Northeast of Thailand" ? " all-routes-northeast-marker" : ""}${region === "The East of Thailand" ? " all-routes-east-marker" : ""}${region === "The West of Thailand" ? " all-routes-west-marker" : ""}${region === "The South of Thailand" ? " all-routes-south-marker" : ""}`} key={region}>
            <RegionPin />
            <span id={region === "Bangkok" ? "all-routes-bangkok-heading" : undefined}>{region}</span>
            {region === "Bangkok" && bangkokCards}
            {region === "The Northeast of Thailand" && northeastCard}
            {region === "The South of Thailand" && southCard}
            {region === "The West of Thailand" && westCard}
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
        <div className="all-routes-north-card-placement">
          <div className="features-home-copy-section pricing-reference-body">
            <div className="features-browse-comparison-grid">
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-fifth" aria-label="Bangkok to Tha Phae Gate, Chiang Mai">
                <img src="/all-routes-assets/new-routes/ThaPhaeGateandLanternStreet.webp" alt="Tha Phae Gate and lantern street in Chiang Mai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Tha Phae Gate</span><span>(Chiang Mai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-sixth" aria-label="Chiang Mai to Doi Suthep">
                <img src="/all-routes-assets/new-routes/GoldenChediatDoiSuthep.webp" alt="Golden chedi at Wat Phra That Doi Suthep in Chiang Mai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Mai ⇄</span><span className="prb-airport-destinations"><span>Doi Suthep</span><span>(Chiang Mai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-seventh" aria-label="Chiang Mai to Night Safari">
                <img src="/all-routes-assets/new-routes/ChiangMaiNightSafariEntrance.webp" alt="Entrance to Chiang Mai Night Safari" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Mai ⇄</span><span className="prb-airport-destinations"><span>Night Safari</span><span>(Chiang Mai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-eighth" aria-label="Chiang Mai to Mae Kampong">
                <img src="/all-routes-assets/new-routes/MistyMaeKampongVillageStreet.webp" alt="Mae Kampong village street in Chiang Mai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Mai ⇄</span><span className="prb-airport-destinations"><span>Mae Kampong</span><span>(Chiang Mai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-ninth" aria-label="Chiang Mai to Mon Jam">
                <img src="/all-routes-assets/new-routes/SunriseOveraMountainDomeResort.webp" alt="Mountain dome resort at sunrise in Mon Jam, Chiang Mai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Mai ⇄</span><span className="prb-airport-destinations"><span>Mon Jam</span><span>(Chiang Mai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-tenth" aria-label="Chiang Mai to Elephant Camp, Mae Taeng">
                <img src="/all-routes-assets/new-routes/ElephantsCrossingaJungleRiver.webp" alt="Elephants crossing a jungle river near Mae Taeng, Chiang Mai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Mai ⇄</span><span className="prb-airport-destinations"><span>Elephant Camp</span><span>(Mae Taeng)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-eleventh" aria-label="Bangkok to Chiang Rai Clock Tower">
                <img src="/all-routes-assets/new-routes/RainyNeonClockTowerBoulevard.webp" alt="Chiang Rai Clock Tower at night" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Clock Tower</span><span>(Chiang Rai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-twelfth" aria-label="Chiang Rai to Wat Rong Khun">
                <img src="/all-routes-assets/new-routes/WatRongKhunReflectedinLight.webp" alt="Wat Rong Khun reflected in the pond in Chiang Rai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Rai ⇄</span><span className="prb-airport-destinations"><span>Wat Rong Khun</span><span>(Chiang Rai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-thirteenth" aria-label="Chiang Rai to Doi Tung">
                <img src="/all-routes-assets/new-routes/DoiTungVillainBloom.webp" alt="Doi Tung villa and flower gardens in Chiang Rai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Rai ⇄</span><span className="prb-airport-destinations"><span>Doi Tung</span><span>(Chiang Rai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-fourteenth" aria-label="Chiang Rai to Golden Triangle">
                <img src="/all-routes-assets/new-routes/GoldenTriangleRiversideBoat.webp" alt="Golden Buddha and boats at the Golden Triangle in Chiang Rai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Rai ⇄</span><span className="prb-airport-destinations"><span>Golden Triangle</span><span>(Chiang Rai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-fifteenth" aria-label="Chiang Rai to Doi Mae Salong">
                <img src="/all-routes-assets/new-routes/DoiMaeSalongMistyTeaVillage.webp" alt="Tea village and misty mountains at Doi Mae Salong in Chiang Rai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Rai ⇄</span><span className="prb-airport-destinations"><span>Doi Mae Salong</span><span>(Chiang Rai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-sixteenth" aria-label="Chiang Rai to Doi Chang">
                <img src="/all-routes-assets/new-routes/DoiChangMountainRetreatSunset.webp" alt="Mountain retreat at sunset in Doi Chang, Chiang Rai" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Chiang Rai ⇄</span><span className="prb-airport-destinations"><span>Doi Chang</span><span>(Chiang Rai)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-seventeenth" aria-label="Bangkok to Mae Hong Son Town">
                <img src="/all-routes-assets/new-routes/MaeHongSonTownGoldenTempleLake.webp" alt="Temple buildings reflected in the lake in Mae Hong Son town" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Mae Hong Son Town</span><span>(Mae Hong Son)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-eighteenth" aria-label="Mae Hong Son to Pai">
                <img src="/all-routes-assets/new-routes/PaiWalkingStreetNight.webp" alt="Pai Walking Street at night in Mae Hong Son" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Mae Hong Son ⇄</span><span className="prb-airport-destinations"><span>Pai</span><span>(Mae Hong Son)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-nineteenth" aria-label="Mae Hong Son to Ban Rak Thai">
                <img src="/all-routes-assets/new-routes/BanRakThaiMistyLake.webp" alt="Misty sunrise over Ban Rak Thai village and lake in Mae Hong Son" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Mae Hong Son ⇄</span><span className="prb-airport-destinations"><span>Ban Rak Thai</span><span>(Mae Hong Son)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-next" aria-label="Bangkok to Sukhothai Historical Park">
                <img src="/all-routes-assets/new-routes/AncientBuddhaAmidstSukhothaiRuins.webp" alt="Seated Buddha statue amid ancient ruins at Sukhothai Historical Park" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Sukhothai</span><span>Historical Park</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card" aria-label="Bangkok to Wat Phra Si Rattana Mahathat Woramahawihan, Phitsanulok">
                <img src="/all-routes-assets/new-routes/ThaiTempleRuinsUnderBlueSkies.webp" alt="Phra Buddha Chinnarat and the prang at Wat Phra Si Rattana Mahathat Woramahawihan in Phitsanulok" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Wat Phra Si</span><span>Rattana Mahathat</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-third" aria-label="Bangkok to Khao Kho, Phetchabun">
                <img src="/all-routes-assets/new-routes/WatPhaSornKaewPanoramicMountainTemple.webp" alt="Wat Pha Sorn Kaew overlooking mountain ranges in Khao Kho, Phetchabun" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khao Kho</span><span>(Phetchabun)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
              <button type="button" className="prb-area-card features-browse-moved-card all-routes-north-route-card all-routes-north-route-card-fourth" aria-label="Bangkok to Mueang Tak District, Tak Province">
                <img src="/all-routes-assets/new-routes/WelcometoTakHighwaySunset.webp" alt="Welcome sign and highway in Tak at sunset" width="215" height="102" loading="lazy" />
                <div className="prb-route-card-info features-browse-moved-route-info">
                  <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Mueang Tak</span><span>(Tak)</span></span></h3>
                  <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllRoutesRegionLinks;
