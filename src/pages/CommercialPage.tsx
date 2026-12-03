import React, {useRef} from 'react';
import {Instagram} from 'lucide-react';
import {BRAND, MEDIA} from '../data/siteData';
import {useEditorialMotion} from '../hooks/useEditorialMotion';
import {BorderlessCTA, EditorialImage, NavigateFn} from '../components/EditorialPrimitives';

interface CommercialPageProps {
  onNavigate: NavigateFn;
}

export const CommercialPage: React.FC<CommercialPageProps> = ({onNavigate}) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useEditorialMotion(pageRef, 'commercial');

  return (
    <div ref={pageRef}>
      {/* 1. COMMERCIAL HERO */}
      <section className="relative min-h-[78vh] flex items-end pb-16 sm:pb-24 pt-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <EditorialImage
            src={MEDIA.commercialPipingSystem.src}
            alt={MEDIA.commercialPipingSystem.alt}
            priority
            parallax
            className="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#173B5C]/75 via-[#173B5C]/20 to-[#173B5C]/80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#173B5C]/82 via-[#173B5C]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-3xl">
            <p
              data-hero-stagger
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#28B8C5] mb-4"
            >
              Commercial Plumbing · Orange County, CA
            </p>
            <h1
              data-hero-stagger
              className="font-heading font-extrabold text-[#FAFAF7] uppercase tracking-tight leading-[0.98]"
              style={{fontSize: 'clamp(2.35rem, 4.8vw, 4.35rem)'}}
            >
              COMMERCIAL PLUMBING.
              <br />
              PRECISION IN EVERY DETAIL.
            </h1>
            <p
              data-hero-stagger
              className="mt-6 text-base sm:text-lg text-[#EDF3F7] max-w-xl leading-relaxed"
            >
              Disciplined piping installations, domestic water manifolds, valve assemblies, and mechanical room plumbing across Orange County commercial properties.
            </p>
            <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              <BorderlessCTA
                label="REQUEST A COMMERCIAL QUOTE"
                tone="light"
                onClick={() => onNavigate('/our-work-contact', 'enquiry')}
              />
              <BorderlessCTA
                label="VIEW @JAMESBPLUMBING"
                tone="light"
                href={BRAND.instagramUrl}
                external
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MECHANICAL & PIPING SYSTEMS SPLIT */}
      <section id="mechanical-systems" className="bg-[#FAFAF7] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div data-reveal className="lg:col-span-5 flex flex-col gap-6">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2]">
                Core Commercial Capabilities
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.05] tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.85rem)'}}
              >
                Clean mechanical layout engineered for reliability and access.
              </h2>
              <p className="text-base text-[#293746] leading-relaxed">
                Commercial plumbing demands clarity under load. Whether assembling multi-zone copper supply headers or fitting high-capacity domestic hot water equipment, James Benitez Plumbing prioritises level runs, serviceable isolation valving, and clean joints.
              </p>

              <div className="divide-y divide-[#173B5C]/15 border-t border-b border-[#173B5C]/15 mt-2">
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#173B5C]">
                    Copper Supply Headers &amp; Isolation Manifolds
                  </h3>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Balanced branch distribution with full-port ball valves and clear zone identification.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#173B5C]">
                    Commercial Water Heating Banks
                  </h3>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Wall-mounted tankless cascades, recirculation pumps, expansion vessels, and pressure relief piping.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#173B5C]">
                    Rough-In Piping, Fixtures &amp; Valve Replacement
                  </h3>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Domestic cold/hot lines, drain-waste-vent rough-ins, commercial trim, and pressure regulator replacements.
                  </p>
                </div>
              </div>
            </div>

            <div data-reveal className="lg:col-span-7">
              <EditorialImage
                src={MEDIA.heroCommercialCopper.src}
                alt={MEDIA.heroCommercialCopper.alt}
                className="w-full aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMMERCIAL PROCESS SEQUENCE — ICE GREY */}
      <section id="commercial-process" className="ambient-ice-band py-20 sm:py-28 border-y border-[#173B5C]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div data-reveal className="lg:col-span-5">
              <EditorialImage
                src={MEDIA.copperCraftDetail.src}
                alt={MEDIA.copperCraftDetail.alt}
                className="w-full aspect-[3/4] max-h-[640px]"
              />
            </div>

            <div data-reveal className="lg:col-span-7">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2] mb-3">
                Execution Standard
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.05] tracking-tight mb-10"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.85rem)'}}
              >
                From plan review to hydrostatic sign-off.
              </h2>

              <div className="divide-y divide-[#173B5C]/15 border-t border-b border-[#173B5C]/15">
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <span className="sm:col-span-2 font-heading font-extrabold text-2xl text-[#C98250] tabular-nums">
                    01
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading font-bold text-xl text-[#173B5C]">
                      Site Walkthrough &amp; Plan Review
                    </h3>
                    <p className="text-sm sm:text-base text-[#293746]/90 mt-1.5">
                      Confirming water demand, gas supply capacity, structural routing clearances, and shutoff access before cutting pipe.
                    </p>
                  </div>
                </div>

                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <span className="sm:col-span-2 font-heading font-extrabold text-2xl text-[#C98250] tabular-nums">
                    02
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading font-bold text-xl text-[#173B5C]">
                      Strut Framing &amp; Precision Pipework
                    </h3>
                    <p className="text-sm sm:text-base text-[#293746]/90 mt-1.5">
                      Plumb vertical risers, consistent hanger spacing, clean copper soldering or brazing, and properly pitched drainage runs.
                    </p>
                  </div>
                </div>

                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <span className="sm:col-span-2 font-heading font-extrabold text-2xl text-[#C98250] tabular-nums">
                    03
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading font-bold text-xl text-[#173B5C]">
                      Pressure Testing &amp; System Commissioning
                    </h3>
                    <p className="text-sm sm:text-base text-[#293746]/90 mt-1.5">
                      Full gauge verification under test pressure, valve cycling, and clean walkthrough handoff with property management.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
                <BorderlessCTA
                  label="REQUEST A PLUMBING QUOTE"
                  tone="navy"
                  onClick={() => onNavigate('/our-work-contact', 'enquiry')}
                />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#2869B2] hover:text-[#173B5C]"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>SEE RECENT WORK ON INSTAGRAM</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM QUOTE STRIP */}
      <section className="ambient-hydraulic-band text-[#FAFAF7] py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div data-reveal className="max-w-2xl">
            <h2
              className="font-heading font-extrabold text-[#FAFAF7] leading-[1.06] tracking-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)'}}
            >
              Planning a commercial plumbing installation or upgrade in Orange County?
            </h2>
          </div>
          <div data-reveal className="shrink-0">
            <BorderlessCTA
              label="START PROJECT ENQUIRY"
              tone="light"
              onClick={() => onNavigate('/our-work-contact', 'enquiry')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
