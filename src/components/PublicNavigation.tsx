import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLevel2Language } from "@/hooks/useLevel2Language";
import type { Language } from "@/contexts/LanguageContext";
import { useMemberSession, memberLoginHref } from "@/components/member-preview/member-navigation";
import { writeMemberSession } from "@/components/member-preview/session";
import { memberUrl } from "@/components/member-preview/ui";

// ============================================
// PublicNavigation - Level 1+2
// L1: Static English shell, immediate render
// L2: Silent language swap after bootstrap
// ============================================

const VALID_LANGS: Language[] = ['en', 'th', 'zh', 'ja', 'ko', 'ru', 'ar', 'de', 'fr', 'es', 'id', 'hi', 'vi', 'my'];

interface PublicNavigationProps {
  portalHref?: string;
  portalLabel?: string;
  memberContext?: {
    signedIn: boolean;
    loginHref: string;
    accountHref: string;
    balanceHref?: string;
    shuttleHref?: string;
    onLanguageChange?: (language: Language) => void;
  };
}

const PublicNavigation = ({ portalHref = "/", portalLabel = "Portal", memberContext }: PublicNavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language, ready, setLanguage, allLanguages } = useLevel2Language();
  const navigate = useNavigate();
  const location = useLocation();
  const uiSession = useMemberSession();
  const isShuttlePublicPage = ["/landing", "/shuttle", "/pricing"].includes(location.pathname) || /^\/(en|th|zh|ja|ko|ru|ar|de|fr|es|id|hi|vi|my)\/shuttle$/.test(location.pathname);
  const navigationContext = memberContext ?? (isShuttlePublicPage ? {
    signedIn: !!uiSession,
    loginHref: memberLoginHref(`${location.pathname}${location.search}${location.hash}`),
    accountHref: memberUrl("profile"),
    balanceHref: uiSession && uiSession.tier !== "General" ? memberUrl("shuttle/balance") : undefined,
    onLanguageChange: (nextLanguage: Language) => {
      if (uiSession) writeMemberSession({ ...uiSession, language: nextLanguage });
    },
  } : undefined);

  const bookingHref = `/${language}/shuttle#booking`;
  const navLinks = [
    { name: t('nav.home', 'Home'), href: "/landing", isRoute: true },
    { name: t('nav.services', 'Services'), href: "#services", isRoute: false },
    { name: t('nav.pricing', 'Pricing'), href: "/pricing", isRoute: true },
    { name: t('nav.booking', 'Book Now'), href: bookingHref, isRoute: true },
    ...(navigationContext?.signedIn && navigationContext.balanceHref ? [{ name: t('nav.balancePayments', 'Balance & Payments'), href: navigationContext.balanceHref, isRoute: true }] : []),
    { name: t('nav.contact', 'Contact'), href: "#contact", isRoute: false },
  ].map(link => memberContext ? {
      ...link,
      href: link.href === "/landing" ? memberContext.shuttleHref ?? link.href : link.href.startsWith("#") ? `${memberContext.shuttleHref ?? "/en/shuttle"}${link.href}` : link.href,
      isRoute: true,
    } : link);
  const accountHref = navigationContext ? navigationContext.signedIn ? navigationContext.accountHref : navigationContext.loginHref : "/auth";
  const accountLabel = navigationContext?.signedIn ? language === "th" ? "บัญชี IBB ของฉัน" : "My IBB account" : `${t('nav.login', 'Login')} / ${t('nav.signup', 'Sign Up')}`;
  const desktopNavLinks = navLinks.flatMap(link => link.href === "/pricing" ? [
    link,
    { name: t('nav.bookingGuide', 'Booking Guide'), href: "booking-guide-menu", isRoute: false },
  ] : [link]);

  const handleNavigationClick = (href: string) => {
    if (href === "/landing" || href === "/pricing" || href === navigationContext?.shuttleHref) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  };

  const handleDesktopSectionClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "#services" && location.pathname === "/pricing") {
      event.preventDefault();
      navigate("/landing#services");
    }
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value as Language;

    // If on /:lang/shuttle, update the URL lang segment too
    const langShuttleMatch = location.pathname.match(
      /^\/(en|th|zh|ja|ko|ru|ar|de|fr|es|id|hi|vi|my)\/(shuttle)$/
    );
    if (langShuttleMatch && VALID_LANGS.includes(newLang)) {
      setLanguage(newLang);
      navigationContext?.onLanguageChange?.(newLang);
      navigate(`/${newLang}/${langShuttleMatch[2]}${location.hash}`, { replace: true });
      return;
    }

    setLanguage(newLang);
    navigationContext?.onLanguageChange?.(newLang);
  };

  const LanguageSelector = ({ className = "" }: { className?: string }) => (
    <div className={cn("relative", className)}>
      <select
        value={language}
        onChange={handleLanguageChange}
        className="appearance-none bg-secondary text-secondary-foreground border-2 border-secondary-foreground rounded-md px-3 py-1 pr-8 text-[16px] cursor-pointer hover:border-secondary-foreground/80 transition-colors focus:outline-none focus:border-secondary-foreground"
      >
        {ready ? (
          allLanguages.map((l) => (
            <option key={l.code} value={l.code}>{l.label}</option>
          ))
        ) : (
          <option value="en">English</option>
        )}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground pointer-events-none" />
    </div>
  );

  return (
    <nav className="bg-secondary sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] items-center py-[0.325rem]">
          <div className="flex items-center justify-start">
            <Link
              to={portalHref}
              onClick={() => handleNavigationClick(portalHref)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0e3b30] px-4 py-2 text-sm font-medium text-white shadow-[0_3px_8px_rgba(0,0,0,.2)] transition-colors hover:bg-[#174d3f]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {portalLabel}
            </Link>
          </div>

          <ul className="flex items-center justify-center gap-8 lg:gap-10">
            {desktopNavLinks.map((link) => (
              <li key={link.href}>
                {link.href === "booking-guide-menu" ? (
                  <button
                    type="button"
                    aria-disabled="true"
                    className="text-secondary-foreground hover:text-secondary-foreground/80 text-sm lg:text-[16.5px] transition-colors hover:underline underline-offset-4"
                  >
                    {link.name}
                  </button>
                ) : link.isRoute ? (
                  <Link
                    to={link.href}
                    onClick={() => handleNavigationClick(link.href)}
                    className="text-secondary-foreground hover:text-secondary-foreground/80 text-sm lg:text-[16.5px] transition-colors hover:underline underline-offset-4"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={(event) => handleDesktopSectionClick(event, link.href)}
                    className="text-secondary-foreground hover:text-secondary-foreground/80 text-sm lg:text-[16.5px] transition-colors hover:underline underline-offset-4"
                  >
                    {link.name}
                  </a>
                )}
              </li>
            ))}
            <li>
              <Link
                to={accountHref}
                className="text-secondary-foreground hover:text-secondary-foreground/80 text-sm lg:text-[16.5px] transition-colors hover:underline underline-offset-4"
              >
                {accountLabel}
              </Link>
            </li>
          </ul>

          <div className="flex items-center justify-end">
            <LanguageSelector />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className="flex items-center justify-between py-[0.325rem]">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <LanguageSelector />
          </div>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              isOpen ? "max-h-[500px] pb-4" : "max-h-0"
            )}
          >
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  to={portalHref}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0e3b30] px-4 py-2 text-sm font-medium text-white shadow-[0_3px_8px_rgba(0,0,0,.2)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {portalLabel}
                </Link>
              </li>
              {desktopNavLinks.map((link) => (
                <li key={link.href}>
                  {link.href === "booking-guide-menu" ? (
                    <button
                      type="button"
                      aria-disabled="true"
                      className="block py-2 text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
                    >
                      {link.name}
                    </button>
                  ) : link.isRoute ? (
                    <Link
                      to={link.href}
                      onClick={() => {
                        setIsOpen(false);
                      }}
                      className="block py-2 text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-2 text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
              <li className="border-t border-secondary-foreground/20 pt-2 mt-2">
                <Link
                  to={accountHref}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
                >
                  {accountLabel}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavigation;
