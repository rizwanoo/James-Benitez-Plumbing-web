import React, {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, X} from 'lucide-react';
import {PageRoute} from '../data/siteData';
import {BorderlessCTA, BrandLogoLockup, NavigateFn} from './EditorialPrimitives';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: NavigateFn;
}

export const Navbar: React.FC<NavbarProps> = ({currentRoute, onNavigate}) => {
  const [scrolled, setScrolled] = useState(false);
  const [plumbingOpen, setPlumbingOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePlumbingOpen, setMobilePlumbingOpen] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setPlumbingOpen(true);
  };

  const closeDropdownDelayed = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
    }
    dropdownTimerRef.current = window.setTimeout(() => {
      setPlumbingOpen(false);
    }, 180);
  };

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setPlumbingOpen(false);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const useLightText = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAFAF7]/96 backdrop-blur-md border-b border-[#B6C1CC]/45 py-2.5 shadow-[0_6px_28px_rgba(23,59,92,0.06)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
        {/* Zone 1: Noticeably large original emblem + single-line brand wordmark */}
        <BrandLogoLockup
          size="navbar"
          lightText={useLightText}
          onClick={() => handleLinkClick('/')}
        />

        {/* Zone 2: Clean single-line editorial navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          <button
            type="button"
            data-active={currentRoute === '/'}
            onClick={() => handleLinkClick('/')}
            className={`nav-editorial-link border-0 bg-transparent cursor-pointer shrink-0 ${
              useLightText ? 'text-[#FAFAF7] hover:text-[#28B8C5]' : 'text-[#173B5C] hover:text-[#2869B2]'
            }`}
          >
            HOME
          </button>

          {/* Dropdown wrapper with seamless hover bridge */}
          <div
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdownDelayed}
          >
            <button
              type="button"
              aria-expanded={plumbingOpen}
              aria-haspopup="true"
              data-active={currentRoute === '/commercial-plumbing'}
              onClick={() => handleLinkClick('/commercial-plumbing')}
              onFocus={openDropdown}
              className={`nav-editorial-link border-0 bg-transparent cursor-pointer shrink-0 ${
                useLightText ? 'text-[#FAFAF7] hover:text-[#28B8C5]' : 'text-[#173B5C] hover:text-[#2869B2]'
              }`}
            >
              <span>PLUMBING</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${plumbingOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {plumbingOpen && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdownDelayed}
                className="absolute left-0 top-full pt-3 min-w-[270px] z-50"
              >
                <div className="bg-[#FAFAF7] border-t-2 border-[#2869B2] shadow-[0_20px_48px_rgba(23,59,92,0.16)] py-4 px-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/commercial-plumbing')}
                    className="text-left border-0 bg-transparent p-0 py-1 font-semibold text-sm text-[#173B5C] hover:text-[#2869B2] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Commercial Plumbing Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/commercial-plumbing', 'mechanical-systems')}
                    className="text-left border-0 bg-transparent p-0 py-1 font-medium text-sm text-[#293746] hover:text-[#2869B2] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Piping &amp; Mechanical Systems
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/commercial-plumbing', 'commercial-process')}
                    className="text-left border-0 bg-transparent p-0 py-1 font-medium text-sm text-[#293746] hover:text-[#2869B2] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Rough-In &amp; Inspection Workflow
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            data-active={currentRoute === '/tankless-slab-leaks'}
            onClick={() => handleLinkClick('/tankless-slab-leaks', 'tankless')}
            className={`nav-editorial-link border-0 bg-transparent cursor-pointer shrink-0 ${
              useLightText ? 'text-[#FAFAF7] hover:text-[#28B8C5]' : 'text-[#173B5C] hover:text-[#2869B2]'
            }`}
          >
            TANKLESS
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/tankless-slab-leaks', 'slab-leaks')}
            className={`nav-editorial-link border-0 bg-transparent cursor-pointer shrink-0 ${
              useLightText ? 'text-[#FAFAF7] hover:text-[#28B8C5]' : 'text-[#173B5C] hover:text-[#2869B2]'
            }`}
          >
            SLAB LEAKS
          </button>

          <button
            type="button"
            data-active={currentRoute === '/our-work-contact'}
            onClick={() => handleLinkClick('/our-work-contact', 'work')}
            className={`nav-editorial-link border-0 bg-transparent cursor-pointer shrink-0 ${
              useLightText ? 'text-[#FAFAF7] hover:text-[#28B8C5]' : 'text-[#173B5C] hover:text-[#2869B2]'
            }`}
          >
            OUR WORK
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/our-work-contact', 'enquiry')}
            className={`nav-editorial-link border-0 bg-transparent cursor-pointer shrink-0 ${
              useLightText ? 'text-[#FAFAF7] hover:text-[#28B8C5]' : 'text-[#173B5C] hover:text-[#2869B2]'
            }`}
          >
            CONTACT
          </button>
        </nav>

        {/* Zone 3: Primary Borderless CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden lg:block">
            <BorderlessCTA
              label="REQUEST A QUOTE"
              tone={useLightText ? 'light' : 'navy'}
              onClick={() => handleLinkClick('/our-work-contact', 'enquiry')}
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border-0 bg-transparent cursor-pointer ${
              useLightText ? 'text-[#FAFAF7]' : 'text-[#173B5C]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAFAF7] border-t border-[#B6C1CC]/50 px-6 py-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="min-h-[44px] text-left font-semibold text-base tracking-wide text-[#173B5C] border-0 border-b border-[#B6C1CC]/40 bg-transparent py-2.5 cursor-pointer"
          >
            HOME
          </button>

          <div className="border-b border-[#B6C1CC]/40">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleLinkClick('/commercial-plumbing')}
                className="min-h-[44px] flex-1 text-left font-semibold text-base tracking-wide text-[#173B5C] border-0 bg-transparent py-2.5 cursor-pointer"
              >
                PLUMBING
              </button>
              <button
                type="button"
                aria-label="Toggle commercial plumbing submenu"
                onClick={() => setMobilePlumbingOpen((v) => !v)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center border-0 bg-transparent text-[#173B5C] cursor-pointer"
              >
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${mobilePlumbingOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
            {mobilePlumbingOpen && (
              <div className="pl-4 pb-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/commercial-plumbing', 'mechanical-systems')}
                  className="min-h-[40px] text-left text-sm font-medium text-[#293746] border-0 bg-transparent py-1 cursor-pointer"
                >
                  Piping &amp; Mechanical Systems
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('/commercial-plumbing', 'commercial-process')}
                  className="min-h-[40px] text-left text-sm font-medium text-[#293746] border-0 bg-transparent py-1 cursor-pointer"
                >
                  Rough-In &amp; Inspection Workflow
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/tankless-slab-leaks', 'tankless')}
            className="min-h-[44px] text-left font-semibold text-base tracking-wide text-[#173B5C] border-0 border-b border-[#B6C1CC]/40 bg-transparent py-2.5 cursor-pointer"
          >
            TANKLESS
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/tankless-slab-leaks', 'slab-leaks')}
            className="min-h-[44px] text-left font-semibold text-base tracking-wide text-[#173B5C] border-0 border-b border-[#B6C1CC]/40 bg-transparent py-2.5 cursor-pointer"
          >
            SLAB LEAKS
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/our-work-contact', 'work')}
            className="min-h-[44px] text-left font-semibold text-base tracking-wide text-[#173B5C] border-0 border-b border-[#B6C1CC]/40 bg-transparent py-2.5 cursor-pointer"
          >
            OUR WORK
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/our-work-contact', 'enquiry')}
            className="min-h-[44px] text-left font-semibold text-base tracking-wide text-[#173B5C] border-0 border-b border-[#B6C1CC]/40 bg-transparent py-2.5 cursor-pointer"
          >
            CONTACT
          </button>

          <div className="pt-4">
            <BorderlessCTA
              label="REQUEST A QUOTE"
              tone="navy"
              onClick={() => handleLinkClick('/our-work-contact', 'enquiry')}
            />
          </div>
        </div>
      )}
    </header>
  );
};
