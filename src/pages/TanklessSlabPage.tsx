import React, {useRef} from 'react';
import {MEDIA} from '../data/siteData';
import {useEditorialMotion} from '../hooks/useEditorialMotion';
import {BorderlessCTA, EditorialImage, NavigateFn} from '../components/EditorialPrimitives';

interface TanklessSlabPageProps {
  onNavigate: NavigateFn;
}

export const TanklessSlabPage: React.FC<TanklessSlabPageProps> = ({onNavigate}) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useEditorialMotion(pageRef, 'tankless-slab');

  return (
    <div ref={pageRef}>
      {/* 1. SPECIALIST SERVICES HERO BAND */}
      <section className="relative bg-[#173B5C] text-[#FAFAF7] pt-36 pb-20 sm:pb-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p
                data-hero-stagger
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#28B8C5] mb-4"
              >
                Core Specialisations · Orange County, California
              </p>
              <h1
                data-hero-stagger
                className="font-heading font-extrabold text-[#FAFAF7] uppercase tracking-tight leading-[0.98]"
                style={{fontSize: 'clamp(2.3rem, 4.8vw, 4.25rem)'}}
              >
                TANKLESS WATER HEATERS &amp; SLAB LEAK SPECIALISTS.
              </h1>
            </div>
            <div data-hero-stagger className="lg:col-span-4 lg:pb-2">
              <p className="text-base text-[#EDF3F7]/85 leading-relaxed mb-6">
                Two dedicated disciplines requiring accurate sizing, neat copper manifold craftsmanship, and disciplined pressure diagnostics.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <a
                  href="#tankless"
                  className="cta-borderless text-[#28B8C5] hover:text-[#FAFAF7]"
                >
                  <span>TANKLESS SECTION</span>
                </a>
                <a
                  href="#slab-leaks"
                  className="cta-borderless text-[#C98250] hover:text-[#FAFAF7]"
                >
                  <span>SLAB LEAK SECTION</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIALTY A: TANKLESS WATER HEATER SPECIALIST (Warm White & Ice Grey) */}
      <section id="tankless" className="bg-[#FAFAF7] py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div data-reveal className="lg:col-span-7">
              <EditorialImage
                src={MEDIA.tanklessManifoldInstall.src}
                alt={MEDIA.tanklessManifoldInstall.alt}
                priority
                className="w-full aspect-[4/3]"
              />
            </div>

            <div data-reveal className="lg:col-span-5 flex flex-col gap-6">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2]">
                Specialty 01 · Tankless Water Heater Specialist
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.04] tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.95rem)'}}
              >
                Wall-mounted tankless precision built for clean annual service.
              </h2>
              <p className="text-base text-[#293746] leading-relaxed">
                Whether replacing an aging storage tank in an Orange County residence or configuring dual-unit banks for commercial hot water demand, a tankless system is only as reliable as the piping, gas supply, and venting behind it.
              </p>

              <div className="divide-y divide-[#173B5C]/15 border-t border-b border-[#173B5C]/15">
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#173B5C]">
                    Symmetrical Copper Manifolds &amp; Service Valves
                  </h3>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Full-port isolation and flush valves positioned cleanly so routine descaling takes minutes without disrupting main lines.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#173B5C]">
                    Gas Load, Venting &amp; Condensate Routing
                  </h3>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Verified gas pipe sizing, code-compliant exhaust terminations, expansion control, and neutralised condensate drainage.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#173B5C]">
                    Recirculation &amp; Multi-Unit Cascades
                  </h3>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Balanced hot-water delivery across multi-story layouts and commercial fixtures without cold-water lag.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <BorderlessCTA
                  label="REQUEST A TANKLESS ESTIMATE"
                  tone="navy"
                  onClick={() => onNavigate('/our-work-contact', 'enquiry')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPECIALTY B: SLAB LEAK SPECIALIST (Deep Slate Contrasting Editorial Feature) */}
      <section id="slab-leaks" className="bg-[#293746] text-[#FAFAF7] py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div data-reveal className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#C98250]">
                Specialty 02 · Slab Leak Specialist
              </p>
              <h2
                className="font-heading font-extrabold text-[#FAFAF7] leading-[1.04] tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.95rem)'}}
              >
                Pinpoint slab leak detection and lasting line reroutes.
              </h2>
              <p className="text-base text-[#EDF3F7]/85 leading-relaxed">
                Across Southern California slab-on-grade construction, copper hot and cold water lines beneath concrete slabs can develop pinhole leaks from soil chemistry, abrasion, or pressure surges. We focus on accurate isolation and clean corrective solutions.
              </p>

              <div className="divide-y divide-[#FAFAF7]/15 border-t border-b border-[#FAFAF7]/15">
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#FAFAF7]">
                    Recognising Early Slab Leak Indicators
                  </h3>
                  <p className="text-sm text-[#EDF3F7]/80 mt-1">
                    Unexplained water-meter movement, warm floor patches, faint running-water sounds, or pressure drops across hot lines.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#FAFAF7]">
                    Line Isolation &amp; Targeted Access
                  </h3>
                  <p className="text-sm text-[#EDF3F7]/80 mt-1">
                    Systematic hot/cold pressure testing to isolate the exact compromised run while minimising unnecessary concrete or finish disruption.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-heading font-bold text-base text-[#FAFAF7]">
                    Above-Slab Manifold Reroutes &amp; Repiping
                  </h3>
                  <p className="text-sm text-[#EDF3F7]/80 mt-1">
                    Replacing vulnerable buried runs with accessible copper manifolds and protected overhead distribution lines.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <BorderlessCTA
                  label="BOOK A SLAB LEAK INSPECTION"
                  tone="light"
                  onClick={() => onNavigate('/our-work-contact', 'enquiry')}
                />
              </div>
            </div>

            <div data-reveal className="lg:col-span-7 order-1 lg:order-2">
              <EditorialImage
                src={MEDIA.slabLeakDiagnostics.src}
                alt={MEDIA.slabLeakDiagnostics.alt}
                className="w-full aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SPECIALTY COMPARISON TABLE — BORDERLESS EDITORIAL GRID (Ice Grey) */}
      <section className="ambient-ice-band py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div data-reveal className="max-w-2xl mb-12">
            <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2] mb-3">
              Service Scope Overview
            </p>
            <h2
              className="font-heading font-extrabold text-[#173B5C] leading-[1.06] tracking-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Choosing the right path for your property.
            </h2>
          </div>

          <div data-reveal className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b-2 border-[#173B5C]">
                  <th className="py-4 pr-6 font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]">
                    Service Focus
                  </th>
                  <th className="py-4 px-6 font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]">
                    Typical Application
                  </th>
                  <th className="py-4 pl-6 font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]">
                    Core Deliverable
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#173B5C]/15 text-sm sm:text-base text-[#293746]">
                <tr>
                  <td className="py-5 pr-6 font-heading font-bold text-[#173B5C]">
                    Residential Tankless Conversion
                  </td>
                  <td className="py-5 px-6">
                    Single-family Orange County homes upgrading from tank storage heaters
                  </td>
                  <td className="py-5 pl-6">
                    Wall-mounted condensing unit, service valves, gas &amp; vent retrofit
                  </td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-heading font-bold text-[#173B5C]">
                    Commercial Tankless Cascade
                  </td>
                  <td className="py-5 px-6">
                    Multi-fixture commercial spaces needing staged hot-water capacity
                  </td>
                  <td className="py-5 pl-6">
                    Parallel copper headers, isolation zones, expansion &amp; recirculation control
                  </td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-heading font-bold text-[#173B5C]">
                    Spot Slab Leak Repair
                  </td>
                  <td className="py-5 px-6">
                    Isolated single failure where direct access is practical
                  </td>
                  <td className="py-5 pl-6">
                    Pressure localization, targeted access, copper repair &amp; pressure retest
                  </td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-heading font-bold text-[#173B5C]">
                    Above-Slab Line Reroute
                  </td>
                  <td className="py-5 px-6">
                    Aging sub-slab copper lines prone to recurring pinhole failures
                  </td>
                  <td className="py-5 pl-6">
                    Bypass manifold assembly &amp; overhead routing eliminating buried slab joints
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div data-reveal className="mt-10">
            <BorderlessCTA
              label="REQUEST A PLUMBING QUOTE"
              tone="navy"
              onClick={() => onNavigate('/our-work-contact', 'enquiry')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
