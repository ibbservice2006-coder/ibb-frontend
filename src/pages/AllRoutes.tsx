import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronRight, Clock3, MapPin } from "lucide-react";
import Header from "@/components/Header";
import PublicNavigation from "@/components/PublicNavigation";
import AllRoutesHero from "@/components/AllRoutesHero";
import AllRoutesRegionLinks from "@/components/AllRoutesRegionLinks";
import About from "@/components/About";
import Services from "@/components/Services";
import ImpressiveService from "@/components/ImpressiveService";
import Features from "@/components/Features";
import FeaturesHomeCopy from "@/components/FeaturesHomeCopy";
import Pricing, { type VehicleType } from "@/components/Pricing";
import VehicleControls from "@/components/pricing/VehicleControls";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

const SEARCH_LIMIT = 4;
const RESULT_GAP = 14;
const searchWords = (text: string) => text.normalize("NFKC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

const CENTRAL_CARD_NAMES = [
  "Ancient City",
  "Koh Kret",
  "Wat Sothon",
  "Phra Pathom",
  "Mahachai",
  "Ayutthaya",
  "Maeklong Railway Market",
  "Amphawa Floating Market",
  "Khun Dan Dam",
  "Suan Phueng",
];

const EAST_CARD_NAMES = ["Pattaya", "Ban Phe Pier", "Koh Chang", "Chanthaburi", "Laem Sok Pier", "Bangsaen Beach", "Laem Chabang Cruise Port", "Samae San", "Ocean Marina Yacht Club", "Nong Nooch Garden"];

function positionCentralCards(coverage: HTMLElement, grid: HTMLElement) {
  const heading = coverage.querySelector<HTMLElement>(".all-routes-central-heading");
  const bangkokCards = [...coverage.querySelectorAll<HTMLElement>(".all-routes-bangkok-grid .features-browse-moved-card")];
  const cards = [...grid.querySelectorAll<HTMLElement>(":scope > .features-browse-moved-card")];
  cards.forEach((card) => {
    const title = card.querySelector("h3")?.innerText.replace(/\s+/g, " ") ?? "";
    card.classList.toggle("all-routes-hua-hin-card", title.includes("Hua Hin"));
    card.classList.toggle("all-routes-phuket-card", title.includes("Phuket") || title.includes("Patong / Karon"));
  });
  const hasHuaHinAndPhuket = cards.some((card) => card.classList.contains("all-routes-hua-hin-card"))
    && cards.some((card) => card.classList.contains("all-routes-phuket-card"));
  coverage.classList.toggle("all-routes-hua-hin-phuket-shifted", hasHuaHinAndPhuket);
  if (!heading || bangkokCards.length === 0 || cards.length === 0) return;

  const centralCards = CENTRAL_CARD_NAMES.flatMap((name) => cards.filter((card) => card.querySelector("h3")?.innerText.replace(/\s+/g, " ").includes(name)));
  if (centralCards.length === 0) return;

  // Measure the original grid slots before replacing the cards' transforms.
  centralCards.forEach((card) => {
    card.classList.remove("all-routes-central-card");
    card.style.removeProperty("--route-central-x");
    card.style.removeProperty("--route-central-y");
    card.style.removeProperty("--route-central-scale");
    card.style.removeProperty("--route-central-scale-x");
    card.style.removeProperty("--route-central-scale-y");
  });
  const baseRects = centralCards.map((card) => {
    // Several legacy All Routes placements use transform: ... !important.
    // Temporarily neutralize only that placement to measure the real grid slot.
    card.style.setProperty("transform", "none", "important");
    const rect = card.getBoundingClientRect();
    card.style.removeProperty("transform");
    return rect;
  });
  const referenceRects = bangkokCards.map((card) => card.getBoundingClientRect()).filter((rect) => rect.width > 0 && rect.height > 0);
  if (referenceRects.length === 0) return;

  const referenceWidth = referenceRects[0].width;
  const referenceHeight = referenceRects[0].height;
  const xPositions = [...new Set(referenceRects.map((rect) => Math.round(rect.left * 100) / 100))].sort((a, b) => a - b);
  const columnGap = xPositions.length > 1 ? xPositions[1] - xPositions[0] - referenceWidth : 14;
  const headingRect = heading.getBoundingClientRect();
  const top = headingRect.bottom + 20;
  const scale = referenceWidth / 300;

  centralCards.forEach((card, index) => {
    const column = index % xPositions.length;
    const row = Math.floor(index / xPositions.length);
    const targetLeft = (xPositions[column] ?? xPositions[0]) + 6;
    const targetTop = top - 1 + row * (referenceHeight + 14);
    const base = baseRects[index];
    card.classList.add("all-routes-central-card");
    card.style.setProperty("--route-central-x", `${targetLeft - base.left}px`);
    card.style.setProperty("--route-central-y", `${targetTop - base.top}px`);
    card.style.setProperty("--route-central-scale", String(base.width > 0 ? referenceWidth / base.width : scale));
    card.style.setProperty("--route-central-scale-x", String(base.width > 0 ? referenceWidth / base.width : scale));
    card.style.setProperty("--route-central-scale-y", String(base.height > 0 ? referenceHeight / base.height : scale));
  });

  const eastHeading = [...coverage.querySelectorAll<HTMLElement>(".all-routes-region-link")]
    .find((link) => link.querySelector("span")?.innerText.trim() === "The East of Thailand");
  const eastCards = EAST_CARD_NAMES.flatMap((name) => cards.filter((card) => card.querySelector("h3")?.innerText.replace(/\s+/g, " ").includes(name)));
  if (eastHeading && eastCards.length === EAST_CARD_NAMES.length) {
    eastCards.forEach((card) => {
      card.classList.remove("all-routes-east-card");
      card.style.removeProperty("--route-central-x");
      card.style.removeProperty("--route-central-y");
      card.style.removeProperty("--route-central-scale-x");
      card.style.removeProperty("--route-central-scale-y");
    });
    const eastBaseRects = eastCards.map((card) => {
      card.style.setProperty("transform", "none", "important");
      card.style.setProperty("translate", "0px 0px", "important");
      const rect = card.getBoundingClientRect();
      card.style.removeProperty("transform");
      card.style.removeProperty("translate");
      return rect;
    });
    const eastTop = eastHeading.getBoundingClientRect().bottom + 16;
    const eastColumnCount = Math.min(5, xPositions.length);
    eastCards.forEach((card, index) => {
      const isLaemSokCard = card.classList.contains("all-routes-laem-sok-card");
      const column = isLaemSokCard ? Math.min(4, eastColumnCount - 1) : index % eastColumnCount;
      const row = isLaemSokCard ? Number(eastColumnCount < 5) : Math.floor(index / eastColumnCount);
      const targetLeft = (xPositions[column] ?? xPositions[0]) + 6;
      const targetTop = eastTop + row * (referenceHeight + 14);
      const base = eastBaseRects[index];
      card.classList.add("all-routes-east-card");
      card.style.setProperty("--route-central-x", `${targetLeft - base.left}px`);
      card.style.setProperty("--route-central-y", `${targetTop - base.top}px`);
      card.style.setProperty("--route-central-scale-x", String(base.width > 0 ? referenceWidth / base.width : scale));
      card.style.setProperty("--route-central-scale-y", String(base.height > 0 ? referenceHeight / base.height : scale));
    });
  }

  const ayutthayaCard = centralCards.find((card) => card.querySelector("h3")?.innerText.replace(/\s+/g, " ").includes("Ayutthaya"));
  if (ayutthayaCard) {
    const coverageRect = coverage.getBoundingClientRect();
    const ayutthayaRect = ayutthayaCard.getBoundingClientRect();
    const originalPanelHeight = getComputedStyle(coverage, "::before").height;
    coverage.style.setProperty("--route-ayutthaya-panel-top", `${ayutthayaRect.bottom - coverageRect.top + 20}px`);
    coverage.style.setProperty("--route-ayutthaya-panel-height", originalPanelHeight);
    coverage.style.setProperty("--route-ayutthaya-panel-display", "block");
    coverage.style.setProperty("--route-north-heading-top", `${ayutthayaRect.bottom - coverageRect.top + 39}px`);
    coverage.style.setProperty("--route-north-heading-left", `${heading.getBoundingClientRect().left - coverageRect.left}px`);

    const northCardPlacement = coverage.querySelector<HTMLElement>(".all-routes-north-card-placement");
    const northCard = northCardPlacement
      ? Array.from(northCardPlacement.querySelectorAll<HTMLElement>(".all-routes-north-route-card"))
          .find((card) => getComputedStyle(card).position !== "absolute")
      : undefined;
    if (northCardPlacement && northCard) {
      const currentLeft = Number.parseFloat(getComputedStyle(northCardPlacement).left) || 0;
      const targetLeft = xPositions[0] ?? 0;
      const correction = targetLeft - northCard.getBoundingClientRect().left;
      northCardPlacement.style.left = `${currentLeft + correction}px`;
    }
  }

  const northeastHeading = [...coverage.querySelectorAll<HTMLElement>(".all-routes-region-link")]
    .find((link) => link.querySelector("span")?.innerText.trim() === "The Northeast of Thailand");
  if (northeastHeading && eastCards.length === EAST_CARD_NAMES.length) {
    const coverageRect = coverage.getBoundingClientRect();
    const northeastRect = northeastHeading.getBoundingClientRect();
    const eastCardBottom = Math.max(...eastCards.map((card) => card.getBoundingClientRect().bottom));
    const targetHeadingTop = eastCardBottom + 39;
    const currentShiftValue = Number.parseFloat(northeastHeading.style.getPropertyValue("--route-northeast-heading-translate"));
    const currentShift = Number.isFinite(currentShiftValue) ? currentShiftValue : 1650;
    northeastHeading.style.setProperty(
      "--route-northeast-heading-translate",
      `${currentShift + targetHeadingTop - northeastRect.top}px`,
    );

    const panelTop = targetHeadingTop - coverageRect.top - 19;
    let panelHeight = Number.parseFloat(getComputedStyle(coverage, "::after").height) || 0;
    coverage.style.setProperty("--route-northeast-panel-top", `${panelTop}px`);
    coverage.style.setProperty("--route-northeast-panel-height", `${panelHeight}px`);
    coverage.style.setProperty("--route-northeast-panel-display", "block");

    const northeastCardPlacement = coverage.querySelector<HTMLElement>(".all-routes-northeast-card-placement");
    const northeastCards = northeastCardPlacement
      ? [...northeastCardPlacement.querySelectorAll<HTMLElement>(".all-routes-northeast-route-card")]
      : [];
    if (northeastCardPlacement && northeastCards.length > 0) {
      const northeastCard = northeastCards[0];
      const currentLeft = Number.parseFloat(getComputedStyle(northeastCardPlacement).left) || 0;
      const targetLeft = xPositions[0] ?? 0;
      const correction = targetLeft - northeastCard.getBoundingClientRect().left;
      northeastCardPlacement.style.left = `${currentLeft + correction}px`;

      const firstCardRect = northeastCard.getBoundingClientRect();
      northeastCards.slice(1).forEach((card, index) => {
        const slot = index + 1;
        const column = slot % xPositions.length;
        const row = Math.floor(slot / xPositions.length);
        const cardLeft = xPositions[column] ?? xPositions[0] ?? 0;
        const cardTop = firstCardRect.top + row * (referenceHeight + RESULT_GAP);
        const positionOriginRect = card.offsetParent?.getBoundingClientRect() ?? northeastCardPlacement.getBoundingClientRect();
        const initialLeft = cardLeft - positionOriginRect.left;
        const initialTop = cardTop - positionOriginRect.top;
        card.style.left = `${initialLeft}px`;
        card.style.top = `${initialTop}px`;
        const renderedRect = card.getBoundingClientRect();
        card.style.left = `${initialLeft + cardLeft - renderedRect.left}px`;
        card.style.top = `${initialTop + cardTop - renderedRect.top}px`;
      });
    }

    const nongKhaiCard = northeastCards.find((card) => card.getAttribute("aria-label") === "Bangkok to Nong Khai");
    if (nongKhaiCard) {
      // Keep a 20px buffer below Nong Khai, then extend the panel another 243px without moving cards.
      panelHeight = Math.max(0, nongKhaiCard.getBoundingClientRect().bottom - coverageRect.top - panelTop + 20 + 243);
      coverage.style.setProperty("--route-northeast-panel-height", `${panelHeight}px`);

      const westHeading = [...coverage.querySelectorAll<HTMLElement>(".all-routes-region-link")]
        .find((link) => link.querySelector("span")?.innerText.trim() === "The West of Thailand");
      if (westHeading) {
        const westRect = westHeading.getBoundingClientRect();
        const currentWestShiftValue = Number.parseFloat(westHeading.style.getPropertyValue("--route-west-marker-translate"));
        const currentWestShift = Number.isFinite(currentWestShiftValue) ? currentWestShiftValue : 1650;
        const targetWestTop = nongKhaiCard.getBoundingClientRect().bottom + 16;
        westHeading.style.setProperty(
          "--route-west-marker-translate",
          `${currentWestShift + targetWestTop - westRect.top}px`,
        );
        const westCardPlacement = westHeading.querySelector<HTMLElement>(".all-routes-west-card-placement");
        const westCards = westCardPlacement
          ? [...westCardPlacement.querySelectorAll<HTMLElement>(".all-routes-west-route-card")]
          : [];
        if (westCardPlacement && westCards.length > 0) {
          const westCard = westCards[0];
          const currentLeft = Number.parseFloat(getComputedStyle(westCardPlacement).left) || 0;
          const correction = nongKhaiCard.getBoundingClientRect().left - westCard.getBoundingClientRect().left;
          westCardPlacement.style.left = `${currentLeft + correction}px`;
          const firstCardRect = westCard.getBoundingClientRect();
          westCards.slice(1).forEach((card, index) => {
            const slot = index + 1;
            const column = slot % xPositions.length;
            const row = Math.floor(slot / xPositions.length);
            const cardLeft = xPositions[column] ?? xPositions[0] ?? 0;
            const cardTop = firstCardRect.top + row * (referenceHeight + RESULT_GAP);
            const positionOriginRect = card.offsetParent?.getBoundingClientRect() ?? westCardPlacement.getBoundingClientRect();
            const initialLeft = cardLeft - positionOriginRect.left;
            const initialTop = cardTop - positionOriginRect.top;
            card.style.left = `${initialLeft}px`;
            card.style.top = `${initialTop}px`;
            const renderedRect = card.getBoundingClientRect();
            card.style.left = `${initialLeft + cardLeft - renderedRect.left}px`;
            card.style.top = `${initialTop + cardTop - renderedRect.top}px`;
          });
        }
      }

      const southHeading = [...coverage.querySelectorAll<HTMLElement>(".all-routes-region-link")]
        .find((link) => link.querySelector("span")?.innerText.trim() === "The South of Thailand");
      if (southHeading) {
        const southRect = southHeading.getBoundingClientRect();
        const currentSouthShiftValue = Number.parseFloat(southHeading.style.getPropertyValue("--route-south-marker-translate"));
        const currentSouthShift = Number.isFinite(currentSouthShiftValue) ? currentSouthShiftValue : 2150;
        const southPinTop = southHeading.querySelector<HTMLElement>(".all-routes-region-pin")?.getBoundingClientRect().top ?? southRect.top;
        const pinTopOffset = southPinTop - southRect.top;
        const targetSouthTop = coverageRect.top + panelTop + panelHeight + 20 - pinTopOffset;
        southHeading.style.setProperty(
          "--route-south-marker-translate",
          `${currentSouthShift + targetSouthTop - southRect.top}px`,
        );

        const southCardPlacement = southHeading.querySelector<HTMLElement>(".all-routes-south-card-placement");
        const southCards = southCardPlacement
          ? [...southCardPlacement.querySelectorAll<HTMLElement>(".all-routes-south-route-card")]
          : [];
        const westReferenceCard = coverage.querySelector<HTMLElement>(".all-routes-west-card-placement .all-routes-west-route-card");
        if (southCardPlacement && southCards.length > 0 && westReferenceCard) {
          const currentLeft = Number.parseFloat(getComputedStyle(southCardPlacement).left) || 0;
          const correction = westReferenceCard.getBoundingClientRect().left - southCards[0].getBoundingClientRect().left;
          southCardPlacement.style.left = `${currentLeft + correction}px`;

          const firstSouthCardRect = southCards[0].getBoundingClientRect();
          southCards.slice(1).forEach((card, index) => {
            const slot = index + 1;
            const column = slot % xPositions.length;
            const row = Math.floor(slot / xPositions.length);
            const cardLeft = xPositions[column] ?? xPositions[0] ?? 0;
            const cardTop = firstSouthCardRect.top + row * (referenceHeight + RESULT_GAP);
            const positionOriginRect = card.offsetParent?.getBoundingClientRect() ?? southCardPlacement.getBoundingClientRect();
            const initialLeft = cardLeft - positionOriginRect.left;
            const initialTop = cardTop - positionOriginRect.top;
            card.style.left = `${initialLeft}px`;
            card.style.top = `${initialTop}px`;
            const renderedRect = card.getBoundingClientRect();
            card.style.left = `${initialLeft + cardLeft - renderedRect.left}px`;
            card.style.top = `${initialTop + cardTop - renderedRect.top}px`;
          });
        }
      }
    }

    const patongCard = cards.find((card) => card.classList.contains("all-routes-phuket-card"));
    const sametCard = coverage.querySelector<HTMLElement>(".all-routes-south-samet-card");
    if (patongCard && sametCard) {
      const sametRect = sametCard.getBoundingClientRect();
      patongCard.style.setProperty("translate", "none", "important");
      patongCard.style.setProperty("transform", `scale(${scale})`, "important");
      patongCard.style.setProperty("transform-origin", "top left", "important");
      const baseRect = patongCard.getBoundingClientRect();
      const targetLeft = sametRect.left;
      const targetTop = sametRect.bottom + RESULT_GAP;
      patongCard.style.setProperty("translate", `${targetLeft - baseRect.left}px ${targetTop - baseRect.top}px`, "important");
    }

    const patongClonePlacement = coverage.querySelector<HTMLElement>(".all-routes-patong-clones-placement");
    const patongClones = [...coverage.querySelectorAll<HTMLButtonElement>(".all-routes-patong-clone-card")];
    if (patongCard && patongClonePlacement) {
      const coverageRect = coverage.getBoundingClientRect();
      const patongRect = patongCard.getBoundingClientRect();
      patongClonePlacement.style.left = `${patongRect.left - coverageRect.left}px`;
      patongClonePlacement.style.top = `${patongRect.top - coverageRect.top}px`;
      patongClones.forEach((clone, index) => {
        const slot = index + 1;
        const column = slot % xPositions.length;
        const row = Math.floor(slot / xPositions.length);
        const targetLeft = xPositions[column] ?? xPositions[0] ?? patongRect.left;
        clone.style.left = `${targetLeft - patongRect.left}px`;
        clone.style.top = `${row * (referenceHeight + RESULT_GAP)}px`;
        clone.style.setProperty("transform", `scale(${scale})`, "important");
        clone.style.setProperty("transform-origin", "top left", "important");
      });
    }

    const baseCoverageHeight = coverage.getBoundingClientRect().height;
    const panelReserve = Math.max(0, Math.ceil(panelTop + panelHeight + 20 - baseCoverageHeight));
    coverage.style.setProperty("--route-northeast-panel-reserve", `${panelReserve}px`);
  }
}

const BANGKOK_ROUTES = [
  { title: "The Grand Palace", image: "GrandPalaceBangkok.webp", alt: "The Grand Palace in Bangkok" },
  { title: "Khlong Lat Mayom", secondLine: "Floating Market", image: "KhlongLatMayomFloatingMarket.webp", alt: "Boats and stalls at Khlong Lat Mayom Floating Market", duration: "≈ 1 hr" },
  { title: "Yaowarat", secondLine: "Chinatown", image: "YaowaratChinatownNightMarket.webp", alt: "Yaowarat Chinatown night market in Bangkok" },
  { title: "Asiatique", image: "AsiatiqueNightlifebytheChaoPhrayaRiver.webp", alt: "Asiatique The Riverfront at night in Bangkok" },
  { title: "Chocolate Ville", image: "TwilightChocolateVilleWaterfrontVillage.webp", alt: "Chocolate Ville waterfront village in Bangkok" },
  { title: "Siam Paragon", image: "SiamParagonatTwilight.webp", alt: "Siam Paragon at twilight in Bangkok" },
  { title: "Erawan Shrine", image: "BangkoksGlowingErawanShrineatDusk.webp", alt: "Erawan Shrine in Bangkok at dusk" },
  { title: "ICONSIAM", image: "ICONSIAMNightsontheChaoPhraya.webp", alt: "ICONSIAM at night on the Chao Phraya River" },
  { title: "Safari World", image: "SafariParkGiraffesZebrasandRhinos.webp", alt: "Safari World wildlife park near Bangkok" },
  { title: "Chao Phraya Dinner Cruise", secondLine: "(River City)", wideHeading: true, image: "RiverCityBangkokatNight.webp", alt: "River City Bangkok pier for dinner cruises" },
];

function attachRouteSearch(coverage: HTMLElement, status: HTMLParagraphElement, emptyState: HTMLDivElement) {
  const heading = coverage.querySelector<HTMLElement>(".all-routes-body-offset .prb-section-heading");
  const field = heading?.querySelector<HTMLInputElement>(".prb-area-search input");
  const description = heading?.querySelector<HTMLElement>(".prb-heading-group p");
  const firstRegion = coverage.querySelector<HTMLElement>(".all-routes-region-link");
  const grid = coverage.querySelector<HTMLElement>(".all-routes-body-offset .features-browse-comparison-grid");
  if (!heading || !field || !description || !firstRegion || !grid) return;

  const cards = [
    ...grid.querySelectorAll<HTMLButtonElement>(":scope > .features-browse-moved-card"),
    ...coverage.querySelectorAll<HTMLButtonElement>(".all-routes-bangkok-grid .features-browse-moved-card"),
    ...coverage.querySelectorAll<HTMLButtonElement>(".all-routes-patong-clone-card"),
  ];
  const originalLabel = field.getAttribute("aria-label");
  const originalReadOnly = field.readOnly;
  field.readOnly = false;
  field.setAttribute("aria-label", "Search routes by area");

  let shown: HTMLButtonElement[] = [];

  const restoreLayout = () => {
    for (const card of shown) {
      delete card.dataset.allRoutesSearchResult;
      card.style.removeProperty("--route-search-scale");
      card.style.removeProperty("--route-search-x");
      card.style.removeProperty("--route-search-y");
    }
    shown = [];
    coverage.style.removeProperty("--route-search-space");
  };

  const setStatus = (message: string, visible = false) => {
    status.classList.toggle("sr-only", !visible);
    if (status.textContent !== message) status.textContent = message;
  };

  const updateResults = () => {
    restoreLayout();
    positionCentralCards(coverage, grid);
    const query = field.value.trim();
    const row = heading.getBoundingClientRect();
    const top = row.bottom + 16;
    emptyState.hidden = Boolean(query);
    if (!query) {
      const section = coverage.getBoundingClientRect();
      emptyState.style.left = `${row.left - section.left}px`;
      emptyState.style.top = `${top - section.top}px`;
      emptyState.style.width = `${row.width}px`;
      setStatus("");
      return;
    }

    const words = searchWords(query);
    const matching = cards.filter((card) => {
      if (card.classList.contains("all-routes-phuket-card") && !card.classList.contains("all-routes-patong-clone-card")) return false;
      const titleWords = searchWords(card.querySelector("h3")?.innerText ?? "");
      return words.length > 0 && words.every((word) => titleWords.some((titleWord) => titleWord.startsWith(word)));
    });
    shown = matching.slice(0, SEARCH_LIMIT);

    const left = row.width >= 700 ? description.getBoundingClientRect().left : row.left;
    if (shown.length === 0) {
      const section = coverage.getBoundingClientRect();
      status.style.left = `${left - section.left}px`;
      status.style.top = `${top - section.top}px`;
      setStatus("No matching routes found. Try another area.", true);
      return;
    }

    setStatus(`Showing ${shown.length} of ${matching.length} matching routes.`);
    let x = left;
    let y = top;
    let rowHeight = 0;
    const targets = shown.map((card) => {
      const size = card.getBoundingClientRect();
      const scale = size.width > 0 ? Math.min(1, (row.right - left) / size.width) : 1;
      const width = size.width * scale;
      if (x > left && x + width > row.right) {
        x = left;
        y += rowHeight + RESULT_GAP;
        rowHeight = 0;
      }
      const target = { x, y, scale };
      x += width + RESULT_GAP;
      rowHeight = Math.max(rowHeight, size.height * scale);
      return target;
    });

    // Reserve room only when the results would cover Airport Transfer.
    const extraSpace = Math.max(0, Math.ceil(y + rowHeight + 24 - firstRegion.getBoundingClientRect().top));
    if (extraSpace) coverage.style.setProperty("--route-search-space", `${extraSpace}px`);

    // Keep the original nodes in their grid slots so their card styles and hover still apply.
    shown.forEach((card, i) => {
      card.dataset.allRoutesSearchResult = "";
      card.style.setProperty("--route-search-scale", String(targets[i].scale));
      if (card.classList.contains("all-routes-phuket-card")) card.style.removeProperty("translate");
    });
    const current = shown.map((card) => card.getBoundingClientRect());
    shown.forEach((card, i) => {
      const translateX = targets[i].x - current[i].left;
      const translateY = targets[i].y - current[i].top;
      card.style.setProperty("--route-search-x", `${translateX}px`);
      card.style.setProperty("--route-search-y", `${translateY}px`);
    });
  };

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !field.value) return;
    event.preventDefault();
    field.value = "";
    updateResults();
  };
  const observer = new ResizeObserver(updateResults);
  observer.observe(heading);
  observer.observe(grid);
  cards.forEach((card) => observer.observe(card));
  field.addEventListener("input", updateResults);
  field.addEventListener("keydown", handleEscape);
  window.addEventListener("resize", updateResults);
  updateResults();

  return () => {
    observer.disconnect();
    field.removeEventListener("input", updateResults);
    field.removeEventListener("keydown", handleEscape);
    window.removeEventListener("resize", updateResults);
    field.readOnly = originalReadOnly;
    if (originalLabel === null) field.removeAttribute("aria-label");
    else field.setAttribute("aria-label", originalLabel);
    restoreLayout();
  };
}

const AllRoutes = () => {
  const location = useLocation();
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("car");
  const coverageRef = useRef<HTMLElement>(null);
  const searchStatusRef = useRef<HTMLParagraphElement>(null);
  const searchEmptyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (coverageRef.current && searchStatusRef.current && searchEmptyRef.current) {
      return attachRouteSearch(coverageRef.current, searchStatusRef.current, searchEmptyRef.current);
    }
  }, []);

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (!hash) return;

    let cancelled = false;
    let attempts = 0;

    const tryScroll = () => {
      if (cancelled) return;
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      attempts += 1;
      if (attempts < 20) window.setTimeout(tryScroll, 50);
    };

    window.setTimeout(tryScroll, 0);
    return () => { cancelled = true; };
  }, [location.hash]);

  return (
    <div className="luxury-preview min-h-screen flex flex-col">
      <Header restoreOriginalOnSmallScreens />
      <PublicNavigation />
      <main className="flex-1">
        <AllRoutesHero />
        <section className="features-home-vehicle-controls pricing-reference-body -mt-[140px]" aria-label="Vehicle selection">
          <div className="prb-content prb-vehicle-content">
            <VehicleControls vehicle={selectedVehicle} onVehicleChange={setSelectedVehicle} />
          </div>
        </section>
        <section ref={coverageRef} className="all-routes-coverage-section" aria-label="Route coverage">
          <div className="all-routes-northeast-panel" aria-hidden="true" />
          <AllRoutesRegionLinks bangkokCards={
            <section className="all-routes-bangkok-placement features-home-copy-section pricing-reference-body" aria-labelledby="all-routes-bangkok-heading">
              <div className="features-browse-comparison-grid all-routes-bangkok-grid">
                {BANGKOK_ROUTES.map((card) => (
                  <div key={card.title} className="all-routes-bangkok-slot">
                    <button type="button" className="prb-area-card features-browse-moved-card">
                      <img src={`/all-routes-assets/new-routes/${card.image}`} alt={card.alt} width="215" height="102" loading="lazy" />
                      <div className="prb-route-card-info features-browse-moved-route-info">
                        {card.secondLine ? (
                          <h3 className={card.wideHeading ? "prb-airport-heading all-routes-bangkok-wide-heading" : "prb-airport-heading"}>
                            <span className="prb-airport-origin">{card.wideHeading ? "Bangkok" : "Bangkok ⇄"}</span>
                            {card.wideHeading && <span className="prb-airport-origin all-routes-bangkok-direction">⇄</span>}
                            <span className="prb-airport-destinations"><span>{card.title}</span><span>{card.secondLine}</span></span>
                          </h3>
                        ) : (
                          <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> {card.title}</h3>
                        )}
                        <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />{card.duration ?? "≈ 0.5 hr"}</span><strong>฿1,200</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          } northeastCard={
            <div className="all-routes-northeast-card-placement">
              <div className="features-home-copy-section pricing-reference-body">
                <div className="features-browse-comparison-grid">
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card" aria-label="Bangkok to Nakhon Ratchasima">
                    <img src="/all-routes-assets/new-routes/ThaoSuranariMonumentPlazainKorat.webp" alt="Thao Suranari Monument Plaza in Nakhon Ratchasima" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Nakhon Ratchasima</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3.5 hrs</span><strong>฿3,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-second" aria-label="Bangkok to Khao Yai">
                    <img src="/all-routes-assets/new-routes/KhaoYaiEuropeanLakesideVillage.webp" alt="European-style lakeside village in Khao Yai" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khao Yai</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3 hrs</span><strong>฿3,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-third" aria-label="Bangkok to Wang Nam Khiao">
                    <img src="/all-routes-assets/new-routes/WangNamKhiaoGoldenSunriseHillsidePavilion.webp" alt="Hillside pavilion resort at sunrise in Wang Nam Khiao" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Wang Nam Khiao</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3.5 hrs</span><strong>฿4,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-fourth" aria-label="Bangkok to Khon Kaen">
                    <img src="/all-routes-assets/new-routes/KhonKaenTwilightTempleReflections.webp" alt="Khon Kaen temple and lakeside at twilight" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khon Kaen</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 5.5 hrs</span><strong>฿5,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-fifth" aria-label="Bangkok to Udon Thani">
                    <img src="/all-routes-assets/new-routes/UdonThaniNeonRoundaboutCityscapeAtNight.webp" alt="Udon Thani city roundabout at night from above" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Udon Thani</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 7 hrs</span><strong>฿6,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-sixth" aria-label="Bangkok to Nong Khai">
                    <img src="/all-routes-assets/new-routes/NongKhaiTwinNagasatSunsetRiverside.webp" alt="Twin Nagas at a riverside promenade in Nong Khai at sunset" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Nong Khai</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 8.5 hrs</span><strong>฿7,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-seventh" aria-label="Bangkok to Nakhon Phanom">
                    <img src="/all-routes-assets/new-routes/NakhonPhanomNagaFountainMekongNight.webp" alt="Naga fountain beside the Mekong River at night in Nakhon Phanom" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Nakhon Phanom</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9 hrs</span><strong>฿8,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-eighth" aria-label="Bangkok to Chiang Khan">
                    <img src="/all-routes-assets/new-routes/ChiangKhanNightMarketGlow.webp" alt="Chiang Khan walking street night market with lanterns" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Chiang Khan</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 8 hrs</span><strong>฿7,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-ninth" aria-label="Bangkok to Phu Ruea">
                    <img src="/all-routes-assets/new-routes/PhuRueaMountainLakesideResortSunrise.webp" alt="Mountain lakeside resort at sunrise near Phu Ruea" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Phu Ruea</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 7.5 hrs</span><strong>฿7,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-northeast-route-card-tenth" aria-label="Bangkok to Dan Sai">
                    <img src="/all-routes-assets/new-routes/DanSaiPhiTaKhonStreetParade.webp" alt="Phi Ta Khon festival parade in Dan Sai" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Dan Sai</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 7 hrs</span><strong>฿6,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          } westCard={
            <div className="all-routes-northeast-card-placement all-routes-west-card-placement">
              <div className="features-home-copy-section pricing-reference-body">
                <div className="features-browse-comparison-grid">
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-west-route-card" aria-label="Bangkok to Kanchanaburi City">
                    <img src="/all-routes-assets/new-routes/KanchanaburiCityRiverKwaiBridge.webp" alt="Train crossing the Bridge over the River Kwai in Kanchanaburi" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Kanchanaburi City</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>฿3,200</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-west-route-card" aria-label="Bangkok to River Kwai">
                    <img src="/all-routes-assets/new-routes/RiverKwaiRiversideFloatingVillasMountainResort.webp" alt="Riverside villas beside the River Kwai with mountains in the distance" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-pattaya-heading">Bangkok <span>⇄</span> River Kwai</h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>฿3,200</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-west-route-card" aria-label="Bangkok to Sai Yok">
                    <img src="/all-routes-assets/new-routes/SaiYokTwilightRiversideBungalowsMistyMountains.webp" alt="Twilight riverside bungalows beneath misty mountains in Sai Yok" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Sai Yok</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3.5 hrs</span><strong>฿3,900</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-west-route-card" aria-label="Bangkok to Sangkhlaburi">
                    <img src="/all-routes-assets/new-routes/SangkhlaburiMistySunriseMonBridge.webp" alt="Sunrise over the Mon Bridge in Sangkhlaburi" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Sangkhlaburi</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 5.5 hrs</span><strong>฿5,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-west-route-card" aria-label="Bangkok to Pilok (Ban E-Tong)">
                    <img src="/all-routes-assets/new-routes/PilokBanETongMistyLakesideVillageDusk.webp" alt="Misty lakeside village at dusk in Pilok, Ban E-Tong" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-pilok-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Pilok</span><span>(Ban E-Tong)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 7 hrs</span><strong>฿6,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          } southCard={
            <div className="all-routes-northeast-card-placement all-routes-south-card-placement">
              <div className="features-home-copy-section pricing-reference-body">
                <div className="features-browse-comparison-grid">
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Phetchaburi City">
                    <img src="/all-routes-assets/new-routes/PhetchaburiCityKhaoWangTwilight.webp" alt="Khao Wang hill and temples at twilight in Phetchaburi City" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Phetchaburi City</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>฿3,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Cha-am">
                    <img src="/all-routes-assets/new-routes/ChaAmBeachSunnyStripedUmbrellas.webp" alt="Sunny beach with striped umbrellas at Cha-am" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Cha-am</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3 hrs</span><strong>฿3,800</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Hua Hin">
                    <img src="/pricing-reference/hua-hin-home.webp" alt="Bangkok to Hua Hin" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Hua Hin</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 2.5 hrs</span><strong>฿3,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Pranburi">
                    <img src="/all-routes-assets/new-routes/PranburiKhaoKalokBeach.webp" alt="Panoramic Khao Kalok beach and resort coastline in Pranburi" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Pranburi</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 3.5 hrs</span><strong>฿4,200</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Sam Roi Yot">
                    <img src="/all-routes-assets/new-routes/SamRoiYotPhrayaNakhonCave.webp" alt="Sunlit Thai pavilion inside Phraya Nakhon Cave in Sam Roi Yot" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Sam Roi Yot</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 4 hrs</span><strong>฿4,800</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-prachuap-card" aria-label="Bangkok to Prachuap Khiri Khan City (Ao Manao)">
                    <img src="/all-routes-assets/new-routes/PrachuapKhiriKhanAoManao.webp" alt="Aerial view of Ao Manao Bay in Prachuap Khiri Khan City" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Prachuap Khiri Khan City</span><span>(Ao Manao)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 5 hrs</span><strong>฿5,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-lomprayah-card" aria-label="Bangkok to Lomprayah Pier (To Koh Tao)">
                    <img src="/all-routes-assets/new-routes/LomprayahPierKohTao.webp" alt="Lomprayah Pier entrance at Thung Makham Noi in Chumphon" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Lomprayah Pier</span><span>(To Koh Tao)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 6 hrs</span><strong>฿6,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-ranong-card" aria-label="Bangkok to Ranong (City & Piers) (To Koh Phayam)">
                    <img src="/all-routes-assets/new-routes/RanongOldTownToIslandFerry.webp" alt="Ranong old town street and ferry on the way to Koh Phayam" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-ranong-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Ranong (City &amp; Piers)</span><span>(To Koh Phayam)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 10 hrs</span><strong>฿11,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Surat Thani City">
                    <img src="/all-routes-assets/new-routes/SuratThaniClockToweratTwilight.webp" alt="Surat Thani City clock tower at twilight" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Surat Thani City</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 9.5 hrs</span><strong>฿10,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-donsak-card" aria-label="Bangkok to Donsak (Town &amp; Piers) (To Koh Samui, Koh Phangan)">
                    <img src="/all-routes-assets/new-routes/ModernCatamaranatTropicalHarbor.webp" alt="Catamaran at a tropical harbor" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-donsak-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Donsak (Town &amp; Piers)</span><span>(To Koh Samui, Koh Phangan)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Khao Sok">
                    <img src="/all-routes-assets/new-routes/TropicalResortAmidstMistyKarstMountains.webp" alt="Resort among the karst mountains of Khao Sok" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khao Sok</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 10.5 hrs</span><strong>฿11,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Cheow Lan Lake (Pier)">
                    <img src="/all-routes-assets/new-routes/CheowLanLakePierandKarstIslands.webp" alt="Cheow Lan Lake pier and limestone karst islands" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Cheow Lan Lake (Pier)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿12,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Phang Nga City">
                    <img src="/all-routes-assets/new-routes/ThaiTownRoadBeneathLimestoneMountain.webp" alt="Phang Nga City street beneath a limestone mountain" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Phang Nga City</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 10.5 hrs</span><strong>฿11,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-surakul-card" aria-label="Bangkok to Surakul Pier (Phang Nga Bay) (Koh Panyee, Khao Tapu)">
                    <img src="/all-routes-assets/new-routes/SurakulPierColorfulLongTailBoatWaterfront.webp" alt="Surakul Pier with a colorful long-tail boat on the waterfront" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-surakul-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Surakul Pier (Phang Nga Bay)</span><span>(Koh Panyee, Khao Tapu)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 10.5 hrs</span><strong>฿11,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-natai-card" aria-label="Bangkok to Natai Beach (Phang Nga)">
                    <img src="/all-routes-assets/new-routes/NataiBeachPhangNga.webp" alt="Aerial view of Natai Beach in Phang Nga" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-natai-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Natai Beach</span><span>(Phang Nga)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿12,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-samet-card" aria-label="Bangkok to Samet Nangshe (Phang Nga)">
                    <img src="/all-routes-assets/new-routes/SametNangshePhangNga.webp" alt="Panoramic view of Phang Nga Bay from Samet Nangshe viewpoint" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-samet-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Samet Nangshe</span><span>(Phang Nga)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-thap-lamu-card" aria-label="Bangkok to Thap Lamu Pier (Similan Islands)">
                    <img src="/all-routes-assets/new-routes/ThapLamuPierSimilanIslands.webp" alt="Thap Lamu Pier waterfront and boats heading to the Similan Islands" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-thap-lamu-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Thap Lamu Pier</span><span>(Similan Islands)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿13,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card" aria-label="Bangkok to Khao Lak">
                    <img src="/all-routes-assets/new-routes/KhaoLakCoastalResortPanorama.webp" alt="Aerial view of the Khao Lak coastline and resort" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khao Lak</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-khura-buri-card" aria-label="Bangkok to Khura Buri Pier (Surin Islands)">
                    <img src="/all-routes-assets/new-routes/KhuraBuriPierSurinIslands.webp" alt="Coastal harbor pier with passenger boats and green mountains" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-khura-buri-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khura Buri Pier</span><span>(Surin Islands)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 11 hrs</span><strong>฿13,000</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                  <button type="button" className="prb-area-card features-browse-moved-card all-routes-northeast-route-card all-routes-south-route-card all-routes-south-rassada-pier-card" aria-label="Bangkok to Phuket Town or Rassada Pier (Phi Phi Islands)">
                    <img src="/all-routes-assets/new-routes/PhuketTownRassadaPierPhiPhiIslands.webp" alt="Composite view of Phuket Old Town and Rassada Pier with passenger boats" width="215" height="102" loading="lazy" />
                    <div className="prb-route-card-info features-browse-moved-route-info">
                      <h3 className="prb-airport-heading all-routes-south-rassada-pier-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Phuket Town</span><span>Rassada Pier (Phi Phi Islands)</span></span></h3>
                      <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>฿13,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          } />
          <div className="all-routes-body-offset">
            <FeaturesHomeCopy
              showAllRoutesButton={false}
              sectionTitle="Browse by Area"
              sectionDescription="Select your pickup and drop-off areas to see the price."
              useAreaIcon
              showUtapaoCard
              hideRiverKwaiCard
              hideHuaHinCard
              phuketCardImage="/all-routes-assets/new-routes/PatongKaronKataBeach.webp"
              phuketCardAlt="Aerial panorama of Patong Beach and Phuket's western beachfront"
              phuketCardTitle="Patong / Karon / Kata Beach"
            />
          </div>
          <div className="all-routes-patong-clones-placement" role="group" aria-label="Kamala, Chalong, Nakhon Si Thammarat, Khanom / Sichon, and Patong route cards">
            <div className="features-home-copy-section pricing-reference-body all-routes-patong-clones-style-scope">
            <div className="features-browse-comparison-grid all-routes-patong-clones-style-grid">
            <button type="button" className="prb-area-card features-browse-moved-card all-routes-phuket-card all-routes-patong-clone-card">
              <img src="/all-routes-assets/new-routes/KamalaSurinBangTaoBeach.jpg?v=kamala-1" alt="Tropical beach panorama for Kamala / Surin and Bang Tao Beach" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Kamala / Surin</span><span>Bang Tao Beach</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card all-routes-phuket-card all-routes-patong-clone-card">
              <img src="/all-routes-assets/new-routes/ChalongPierRawaiNaiHarn.jpg?v=chalong-2" alt="Aerial panorama of Chalong Pier and marina in Phuket" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Chalong Pier</span><span>Rawai / Nai Harn</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card all-routes-phuket-card all-routes-patong-clone-card">
              <img src="/all-routes-assets/new-routes/NakhonSiThammaratCitySunset.jpg?v=nakhon-2" alt="Aerial panorama of Wat Phra Mahathat at sunset in Nakhon Si Thammarat" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Nakhon Si</span><span>Thammarat City</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card all-routes-phuket-card all-routes-patong-clone-card all-routes-khanom-sichon-card">
              <img src="/all-routes-assets/new-routes/KhanomSichonBeachfrontResort.jpg?v=khanom-1" alt="Tropical beachfront resort in Khanom / Sichon" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Khanom / Sichon</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
            <button type="button" className="prb-area-card features-browse-moved-card all-routes-phuket-card all-routes-patong-clone-card all-routes-krabi-card">
              <img src="/all-routes-assets/new-routes/KrabiTownKlongJiladPier.jpg?v=krabi-1" alt="Klong Jilad Pier in Krabi" width="215" height="102" loading="lazy" />
              <div className="prb-route-card-info features-browse-moved-route-info">
                <h3 className="prb-airport-heading"><span className="prb-airport-origin">Bangkok ⇄</span><span className="prb-airport-destinations"><span>Krabi Town</span><span>Klong Jilad Pier</span></span></h3>
                <div className="prb-route-card-bottom"><span className="prb-duration"><Clock3 size={14} />≈ 12 hrs</span><strong>฿12,500</strong><span className="prb-card-arrow"><ChevronRight size={20} /></span></div>
              </div>
            </button>
              </div>
            </div>
          </div>
          <div ref={searchEmptyRef} className="all-routes-search-empty" hidden>
            <MapPin size={28} aria-hidden="true" />
            <strong>Find your destination</strong>
            <p className="text-sm">Search an area to explore routes and prices.</p>
          </div>
          <p ref={searchStatusRef} className="all-routes-search-status sr-only" role="status" />
        </section>
        <div className="all-routes-premium-downstream">
          <About />
          <Services />
          <Features />
          <Pricing selectedVehicle={selectedVehicle} onVehicleChange={setSelectedVehicle}>
            <ImpressiveService titleOverride="Recommended Passenger & Luggage Capacity" descriptionOverride="Capacity shown is a recommendation, not a restriction or guarantee. Actual comfort and luggage capacity may vary depending on passenger size, age, seating arrangement, and luggage size." />
            <Features compact vehicleType={selectedVehicle} />
          </Pricing>
          <BookingSection selectedVehicle={selectedVehicle} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AllRoutes;
