import { useState, useEffect, useRef } from 'react';
import { Home, Menu, ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { navLinks } from '../data/content';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { BrandLogo } from './BrandLogo';
import { Icon3D } from './Icon3D';

interface HeaderProps {
  onOpenRegistration: () => void;
  onOpenAdmin: () => void;
}

export function Header({ onOpenRegistration, onOpenAdmin }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#accueil');
  const headerRef = useRef<HTMLElement>(null);
  const { settings } = useSiteSettings();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  const showAnnouncement =
    settings.announcementEnabled && settings.announcementText.trim().length > 0;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? 'border-[#dfe4ec] bg-white/95 shadow-sm shadow-[#0B1F4B]/6 backdrop-blur-md'
          : 'border-[#edf0f5] bg-white'
      }`}
    >
      {showAnnouncement && (
        <div className="bg-[#0B1F4B] px-4 py-2 text-center text-xs font-semibold text-[#f4deaa] sm:text-[13px]">
          <p className="mx-auto max-w-5xl">{settings.announcementText.trim()}</p>
        </div>
      )}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1 : Logo circulaire PAC + nom officiel complet (fidèle à la capture de référence) */}
        <a
          href="#accueil"
          onClick={() => handleNavClick('#accueil')}
          className="flex shrink-0 items-center gap-2.5 text-[#0B1F4B] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-3"
          aria-label={siteConfig.brand.name}
        >
          <BrandLogo variant="light" size="md" />
          <div className="leading-tight">
            <p className="hidden font-display text-[13px] font-extrabold uppercase tracking-[0.02em] text-[#0B1F4B] sm:block xl:text-[14px]">
              Project Achievement
              <br />
              Consulting Academy
            </p>
            <p className="font-display text-sm font-extrabold text-[#0B1F4B] sm:hidden">
              PAC Academy
            </p>
            <p className="mt-0.5 hidden text-[10px] italic text-[#3b4760] sm:block xl:text-[11px]">
              {siteConfig.brand.signature}
            </p>
          </div>
        </a>

        {/* Zone 2 : Liens de navigation avec icône Accueil et soulignement doré actif */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            const isHome = link.href === '#accueil';
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-1 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isActive
                    ? 'border-[#C6A45C] text-[#0B1F4B]'
                    : 'border-transparent text-[#3b4760] hover:border-[#C6A45C]/60 hover:text-[#0B1F4B]'
                }`}
              >
                {isHome && (
                  <Home
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#0B1F4B]' : 'text-[#5c6880]'
                    }`}
                  />
                )}
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : Bouton doré pill Rejoindre WhatsApp + bouton menu 3 barres (mobile & ordinateur) */}
        <div className="relative flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenRegistration}
            className="hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C6A45C] px-5 py-2.5 text-xs font-extrabold text-[#0B1F4B] shadow-sm shadow-[#C6A45C]/30 transition-colors duration-150 hover:bg-[#d8ba78] focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex sm:text-sm"
          >
            <Icon3D name="whatsapp" size="xs" tone="light" />
            <span>Rejoindre WhatsApp</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="header-menu-panel"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfe4ec] text-[#0B1F4B] transition-colors hover:bg-[#f5f7fa] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Menu déroulant ordinateur (3 barres à droite) */}
          {menuOpen && (
            <div
              id="header-menu-panel"
              className="absolute right-0 top-12 z-50 hidden w-56 overflow-hidden rounded-2xl border border-[#dfe4ec] bg-white p-1.5 shadow-xl shadow-[#0B1F4B]/12 lg:block"
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAdmin();
                }}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-sm font-bold text-[#0B1F4B] transition-colors hover:bg-[#fbf8f1]"
              >
                <ShieldCheck className="h-4 w-4 text-[#a8863d]" />
                <span>Admin</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#dfe4ec] bg-white lg:hidden"
        >
          <nav
            aria-label="Navigation mobile"
            className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
          >
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              const isHome = link.href === '#accueil';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex min-h-[46px] items-center gap-2.5 border-b border-[#edf0f5] text-base transition-colors ${
                    isActive
                      ? 'font-bold text-[#0B1F4B]'
                      : 'font-medium text-[#3b4760] hover:text-[#0B1F4B]'
                  }`}
                >
                  {isHome && <Home aria-hidden="true" className="h-4 w-4 text-[#a8863d]" />}
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C6A45C]"
                    />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAdmin();
              }}
              className="flex min-h-[46px] items-center gap-2.5 border-b border-[#edf0f5] text-left text-base font-semibold text-[#0B1F4B] transition-colors hover:text-[#a8863d]"
            >
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#a8863d]" />
              <span>Admin</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenRegistration();
              }}
              className="mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C6A45C] px-5 py-3 text-sm font-bold text-[#0B1F4B] transition-colors hover:bg-[#d8ba78]"
            >
              <Icon3D name="whatsapp" size="xs" tone="light" />
              <span>JE REJOINS LE GROUPE WHATSAPP</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
