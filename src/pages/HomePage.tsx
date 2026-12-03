import React, {useRef} from 'react';
import {Instagram} from 'lucide-react';
import {BRAND, MEDIA, ORANGE_COUNTY_REGIONS} from '../data/siteData';
import {useEditorialMotion} from '../hooks/useEditorialMotion';
import {
  BorderlessCTA,
  BrandLogoLockup,
  EditorialImage,
  NavigateFn,
} from '../components/EditorialPrimitives';

interface HomePageProps {
  onNavigate: NavigateFn;
}

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useEditorialMotion(pageRef, 'home');

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC FULL-BLEED HERO (Extends behind transparent navbar) */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 pt-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <EditorialImage
            src={MEDIA.heroCommercialCopper.src}
            alt={MEDIA.heroCommercialCopper.alt}
            priority
            parallax
            className="w-full h-full"
          />
          {/* Measured light-preserving scrims strictly for top navbar & left typography legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#173B5C]/70 via-[#173B5C]/15 to-[#173B5C]/75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#173B5C]/80 via-[#173B5C]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-3xl">
            <p
              data-hero-stagger
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#28B8C5] mb-4"
            >
              Orange County, California · {BRAND.instagramHandle}
            </p>
            <h1
              data-hero-stagger
              className="font-heading font-extrabold text-[#FAFAF7] uppercase tracking-tight leading-[0.98]"
              style={{fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)'}}
            >
              PLUMBING EXPERTISE.
              <br />
              BUILT AROUND YOUR NEEDS.
            </h1>
            <p
              data-hero-stagger
              className="mt-6 text-base sm:text-lg text-[#EDF3F7] font-normal max-w-xl leading-relaxed"
            >
              Commercial plumbing, tankless water heater solutions and specialised slab leak services serving Orange County, California.
            </p>

            <div
              data-hero-stagger
              className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4"
            >
              <BorderlessCTA
                label="REQUEST A QUOTE"
                tone="light"
                onClick={() => onNavigate('/our-work-contact', 'enquiry')}
              />
              <BorderlessCTA
                label="EXPLORE OUR SERVICES"
                tone="light"
                onClick={() => onNavigate('/commercial-plumbing')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. JAMES BENITEZ PLUMBING INTRODUCTION — ASYMMETRIC SPLIT (Warm White) */}
      <section className="bg-[#FAFAF7] py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div data-reveal className="lg:col-span-6 flex flex-col gap-7">
              <div className="flex items-center gap-4">
                <BrandLogoLockup
                  size="hero"
                  onClick={() => onNavigate('/our-work-contact', 'about')}
                />
              </div>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.04] tracking-tight"
                style={{fontSize: 'clamp(2rem, 3.6vw, 3.25rem)'}}
              >
                Professional plumbing craft with precision in every fitting.
              </h2>
              <p className="text-base sm:text-lg text-[#293746] leading-relaxed max-w-xl">
                James Benitez Plumbing delivers disciplined commercial installations, high-efficiency tankless water heating systems, and slab leak diagnostics across Orange County. Every copper joint, isolation manifold, and shutoff valve is laid out for long-term serviceability and clean architectural lines.
              </p>
              <div className="pt-4 border-t border-[#173B5C]/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#293746]">
                <div>
                  <p className="font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#2869B2] mb-1">
                    Core Focus
                  </p>
                  <p>Commercial Plumbing · Tankless Systems · Slab Leaks</p>
                </div>
                <div>
                  <p className="font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#2869B2] mb-1">
                    Credentials Note
                  </p>
                  <p>{BRAND.bioClaim}</p>
                </div>
              </div>
              <div className="pt-2">
                <BorderlessCTA
                  label="ABOUT JAMES BENITEZ PLUMBING"
                  tone="navy"
                  onClick={() => onNavigate('/our-work-contact', 'about')}
                />
              </div>
            </div>

            <div data-reveal className="lg:col-span-6">
              <EditorialImage
                src={MEDIA.copperCraftDetail.src}
                alt={MEDIA.copperCraftDetail.alt}
                className="w-full aspect-[4/5] lg:aspect-[3/4] max-h-[680px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMMERCIAL PLUMBING SHOWCASE — ICE GREY EDITORIAL BAND */}
      <section className="ambient-ice-band py-20 sm:py-28 lg:py-32 border-y border-[#173B5C]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-reveal className="lg:col-span-7 order-2 lg:order-1">
              <EditorialImage
                src={MEDIA.commercialPipingSystem.src}
                alt={MEDIA.commercialPipingSystem.alt}
                className="w-full h-full min-h-[340px] lg:min-h-[560px]"
              />
            </div>

            <div data-reveal className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between py-2">
              <div>
                <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2] mb-3">
                  01 · Commercial Plumbing
                </p>
                <h2
                  className="font-heading font-extrabold text-[#173B5C] leading-[1.05] tracking-tight mb-6"
                  style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.85rem)'}}
                >
                  Commercial supply, risers &amp; mechanical room systems.
                </h2>
                <p className="text-base text-[#293746] leading-relaxed mb-8">
                  Built for commercial spaces and demanding operational schedules across Orange County—combining clean copper header fabrication, strut-mounted distribution lines, and serviceable valving.
                </p>
              </div>

              <div className="divide-y divide-[#173B5C]/15 border-t border-b border-[#173B5C]/15">
                <div className="py-4">
                  <p className="font-heading font-bold text-[#173B5C] text-base">
                    01. Copper Supply &amp; Distribution Runs
                  </p>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Levelled Type L copper mains, isolation ball valves, and pressure monitoring stations.
                  </p>
                </div>
                <div className="py-4">
                  <p className="font-heading font-bold text-[#173B5C] text-base">
                    02. Commercial Rough-Ins &amp; Equipment Hookups
                  </p>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Blueprint-aligned fixture rough-ins, sanitary venting, and commercial mechanical tie-ins.
                  </p>
                </div>
                <div className="py-4">
                  <p className="font-heading font-bold text-[#173B5C] text-base">
                    03. System Maintenance &amp; Code Upgrades
                  </p>
                  <p className="text-sm text-[#293746]/85 mt-1">
                    Clean valve replacements, pressure balancing, and preventative mechanical service.
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <BorderlessCTA
                  label="COMMERCIAL PLUMBING"
                  tone="navy"
                  onClick={() => onNavigate('/commercial-plumbing')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TANKLESS & SLAB LEAK SPECIALIST PRESENTATIONS — STAGGERED OVERLAP */}
      <section className="bg-[#173B5C] text-[#FAFAF7] py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Tankless Specialist Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20 lg:pb-28 border-b border-[#FAFAF7]/15">
            <div data-reveal className="lg:col-span-5 flex flex-col gap-6">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#28B8C5]">
                02 · Tankless Water Heater Specialist
              </p>
              <h2
                className="font-heading font-extrabold text-[#FAFAF7] leading-[1.04] tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.95rem)'}}
              >
                Continuous hot water engineered with clean manifold symmetry.
              </h2>
              <p className="text-base text-[#EDF3F7]/85 leading-relaxed">
                From single-residence condensing tankless conversions to multi-unit commercial banks, every installation pairs crisp copper piping with full-port isolation service valves and clean venting geometry.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="TANKLESS SPECIALIST"
                  tone="light"
                  onClick={() => onNavigate('/tankless-slab-leaks', 'tankless')}
                />
              </div>
            </div>

            <div data-reveal className="lg:col-span-7">
              <EditorialImage
                src={MEDIA.tanklessManifoldInstall.src}
                alt={MEDIA.tanklessManifoldInstall.alt}
                className="w-full aspect-[4/3]"
              />
            </div>
          </div>

          {/* Slab Leak Specialist Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-20 lg:pt-28">
            <div data-reveal className="lg:col-span-7 order-2 lg:order-1">
              <EditorialImage
                src={MEDIA.slabLeakDiagnostics.src}
                alt={MEDIA.slabLeakDiagnostics.alt}
                className="w-full aspect-[4/3]"
              />
            </div>

            <div data-reveal className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-6">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#C98250]">
                03 · Slab Leak Specialist
              </p>
              <h2
                className="font-heading font-extrabold text-[#FAFAF7] leading-[1.04] tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.95rem)'}}
              >
                Targeted slab leak diagnostics and clean above-slab reroutes.
              </h2>
              <p className="text-base text-[#EDF3F7]/85 leading-relaxed">
                Protect Orange County foundations and finished flooring from hidden under-slab line failures. We pinpoint pressure drops, isolate compromised runs, and build clean, accessible repipe manifolds.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="SLAB LEAK SERVICES"
                  tone="light"
                  onClick={() => onNavigate('/tankless-slab-leaks', 'slab-leaks')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL-BLEED ARCHITECTURAL FINISH & HORIZONTAL SEQUENCE STRIP */}
      <section className="bg-[#FAFAF7] pt-20 sm:pt-28 pb-16 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 mb-12">
          <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2] mb-3">
                Orange County Craftsmanship
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.04] tracking-tight max-w-2xl"
                style={{fontSize: 'clamp(1.875rem, 3.3vw, 3rem)'}}
              >
                Serving residential estates and commercial properties across Orange County.
              </h2>
            </div>
            <BorderlessCTA
              label="EXPLORE OUR WORK"
              tone="navy"
              onClick={() => onNavigate('/our-work-contact', 'work')}
            />
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div data-reveal className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <EditorialImage
              src={MEDIA.luxuryArchitecturalBath.src}
              alt={MEDIA.luxuryArchitecturalBath.alt}
              className="w-full aspect-[16/9] max-h-[620px]"
            />
          </div>

          {/* Horizontal Editorial Sequence Strip */}
          <div className="mt-10 border-y border-[#173B5C]/12 py-5 bg-[#EDF3F7]">
            <div
              data-horizontal-track
              className="flex items-center gap-12 whitespace-nowrap px-6 text-sm sm:text-base font-heading font-bold uppercase tracking-[0.14em] text-[#173B5C]"
            >
              <span>Newport Beach</span>
              <span className="text-[#C98250]">/</span>
              <span>Irvine</span>
              <span className="text-[#C98250]">/</span>
              <span>Costa Mesa</span>
              <span className="text-[#C98250]">/</span>
              <span>Huntington Beach</span>
              <span className="text-[#C98250]">/</span>
              <span>Laguna Beach</span>
              <span className="text-[#C98250]">/</span>
              <span>Anaheim</span>
              <span className="text-[#C98250]">/</span>
              <span>Orange</span>
              <span className="text-[#C98250]">/</span>
              <span>Tustin</span>
              <span className="text-[#C98250]">/</span>
              <span>Santa Ana</span>
              <span className="text-[#C98250]">/</span>
              <span>Fullerton</span>
              <span className="text-[#C98250]">/</span>
              <span>Yorba Linda</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE JAMES BENITEZ PLUMBING & ORANGE COUNTY FOOTPRINT */}
      <section className="bg-[#FAFAF7] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div data-reveal className="lg:col-span-5">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2] mb-3">
                Why James Benitez Plumbing
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.06] tracking-tight mb-6"
                style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
              >
                Direct accountability from inspection to final pressure test.
              </h2>
              <p className="text-base text-[#293746] leading-relaxed mb-8">
                Homeowners, property managers, and builders rely on direct communication, tidy jobsites, and mechanical work built to look as sharp behind the wall as it performs every day.
              </p>

              <div className="pt-6 border-t border-[#173B5C]/15">
                <p className="font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#C98250] mb-2">
                  Follow Live Field Work
                </p>
                <p className="text-sm text-[#293746] mb-4">
                  See real installations, piping craft, and project updates posted directly by James on Instagram ({BRAND.igPosts} posts · {BRAND.igFollowers} followers).
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#173B5C] hover:text-[#2869B2]"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>VIEW {BRAND.instagramHandle} ON INSTAGRAM</span>
                </a>
              </div>
            </div>

            <div data-reveal className="lg:col-span-7 divide-y divide-[#173B5C]/15 border-t border-b border-[#173B5C]/15">
              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                <span className="sm:col-span-2 font-heading font-extrabold text-2xl text-[#2869B2] tabular-nums">
                  01
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-heading font-bold text-xl text-[#173B5C]">
                    Commercial-Grade Layout Discipline
                  </h3>
                  <p className="text-sm sm:text-base text-[#293746]/90 mt-1.5 leading-relaxed">
                    Every supply line, gas manifold, and valve bank is hung square, supported properly, and labelled for straightforward future service.
                  </p>
                </div>
              </div>

              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                <span className="sm:col-span-2 font-heading font-extrabold text-2xl text-[#2869B2] tabular-nums">
                  02
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-heading font-bold text-xl text-[#173B5C]">
                    Tankless &amp; Slab Leak Specialization
                  </h3>
                  <p className="text-sm sm:text-base text-[#293746]/90 mt-1.5 leading-relaxed">
                    Dedicated experience with condensing tankless water heaters and under-slab water line failures across Orange County slab-on-grade homes.
                  </p>
                </div>
              </div>

              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                <span className="sm:col-span-2 font-heading font-extrabold text-2xl text-[#2869B2] tabular-nums">
                  03
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-heading font-bold text-xl text-[#173B5C]">
                    Orange County Regional Coverage
                  </h3>
                  <div className="mt-2 flex flex-col gap-2 text-sm text-[#293746]/90">
                    {ORANGE_COUNTY_REGIONS.map((item) => (
                      <p key={item.region}>
                        <strong className="text-[#173B5C]">{item.region}:</strong> {item.cities}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONVERSION QUOTE BAND (Animated Hydraulic Navy) */}
      <section className="ambient-hydraulic-band text-[#FAFAF7] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div data-reveal className="max-w-2xl">
            <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#28B8C5] mb-3">
              Start Your Orange County Project
            </p>
            <h2
              className="font-heading font-extrabold text-[#FAFAF7] leading-[1.04] tracking-tight"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3.25rem)'}}
            >
              Need commercial plumbing, a tankless upgrade, or slab leak help?
            </h2>
          </div>

          <div data-reveal className="flex flex-wrap items-center gap-x-10 gap-y-4 shrink-0">
            <BorderlessCTA
              label="REQUEST A PLUMBING QUOTE"
              tone="light"
              onClick={() => onNavigate('/our-work-contact', 'enquiry')}
            />
            <BorderlessCTA
              label="MESSAGE JAMES"
              tone="light"
              href={BRAND.instagramUrl}
              external
            />
          </div>
        </div>
      </section>
    </div>
  );
};
