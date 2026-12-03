import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Check, Copy, Instagram, Upload, X} from 'lucide-react';
import {
  BRAND,
  ORANGE_COUNTY_REGIONS,
  PORTFOLIO_ITEMS,
} from '../data/siteData';
import {useEditorialMotion} from '../hooks/useEditorialMotion';
import {
  BorderlessCTA,
  BrandLogoLockup,
  EditorialImage,
} from '../components/EditorialPrimitives';

interface PhotoPreview {
  name: string;
  mimeType: string;
  dataUrl: string;
  sizeLabel: string;
}

type CategoryFilter =
  | 'All Systems'
  | 'Commercial'
  | 'Tankless'
  | 'Slab Leaks'
  | 'Architectural Finish';

const FILTER_OPTIONS: CategoryFilter[] = [
  'All Systems',
  'Commercial',
  'Tankless',
  'Slab Leaks',
  'Architectural Finish',
];

const SERVICE_OPTIONS = [
  'Commercial Plumbing',
  'Tankless Water Heater',
  'Slab Leak Detection & Repair',
  'General Plumbing Services',
] as const;

export const WorkAboutContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useEditorialMotion(pageRef, 'work-about-contact');

  // Portfolio state
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All Systems');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All Systems') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Contact form state
  const [csrfToken, setCsrfToken] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState<'Commercial' | 'Residential'>('Commercial');
  const [serviceRequired, setServiceRequired] = useState<string>('Commercial Plumbing');
  const [details, setDetails] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    kind: 'delivered' | 'awaiting_smtp' | 'error';
    message: string;
    referenceId?: string;
    briefText?: string;
  } | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.csrfToken === 'string') {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Silently defer; user can still retry or message on Instagram
      });
  }, []);

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const nextPhotos: PhotoPreview[] = [...photos];

    for (const file of files) {
      if (nextPhotos.length >= 3) break;
      if (!allowed.has(file.type)) {
        setFieldErrors((prev) => ({
          ...prev,
          photos: 'Only JPG, PNG, and WebP photographs are supported.',
        }));
        continue;
      }
      if (file.size > 2 * 1024 * 1024) {
        setFieldErrors((prev) => ({
          ...prev,
          photos: 'Each photograph must be 2 MB or smaller.',
        }));
        continue;
      }

      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

      nextPhotos.push({
        name: file.name,
        mimeType: file.type,
        dataUrl,
        sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      });
    }

    setPhotos(nextPhotos);
    setFieldErrors((prev) => {
      const copy = {...prev};
      delete copy.photos;
      return copy;
    });
    e.target.value = '';
  };

  const removePhoto = (idx: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== idx));
  };

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (phone.replace(/\D/g, '').length < 10) errs.phone = 'Please enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errs.email = 'Please enter a valid email address.';
    if (location.trim().length < 2) errs.location = 'Please enter your Orange County city or address area.';
    if (details.trim().length < 15) errs.details = 'Please describe your plumbing project (at least 15 characters).';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    const clientErrs = validateClient();
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const formattedBrief = [
      `James Benitez Plumbing — Project Brief`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Location: ${location.trim()}`,
      `Property: ${propertyType}`,
      `Service: ${serviceRequired}`,
      `Details: ${details.trim()}`,
    ].join('\n');

    try {
      let token = csrfToken;
      if (!token) {
        const tokenRes = await fetch('/api/csrf-token');
        const tokenData = await tokenRes.json();
        token = tokenData.csrfToken || '';
        setCsrfToken(token);
      }

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token,
        },
        body: JSON.stringify({
          csrfToken: token,
          formLoadedAt,
          companyWebsite,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          location: location.trim(),
          propertyType,
          serviceRequired,
          details: details.trim(),
          photos: photos.map((p) => ({
            name: p.name,
            mimeType: p.mimeType,
            dataUrl: p.dataUrl,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitResult({
          kind: 'error',
          message: data?.error || 'Could not submit project enquiry. Please check your entries.',
        });
        return;
      }

      if (data.delivered) {
        setSubmitResult({
          kind: 'delivered',
          referenceId: data.referenceId,
          message: data.message,
        });
        setName('');
        setPhone('');
        setEmail('');
        setLocation('');
        setDetails('');
        setPhotos([]);
      } else {
        setSubmitResult({
          kind: 'awaiting_smtp',
          referenceId: data.referenceId,
          message: data.message,
          briefText: formattedBrief,
        });
      }
    } catch {
      setSubmitResult({
        kind: 'error',
        message: 'Network connection interrupted. Please try again or message @jamesbplumbing on Instagram.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Clipboard blocked
    }
  };

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div ref={pageRef}>
      {/* 1. OPEN PORTFOLIO HEADER */}
      <section id="work" className="bg-[#173B5C] text-[#FAFAF7] pt-36 pb-16 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <p
            data-hero-stagger
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#28B8C5] mb-4"
          >
            Our Work &amp; Direct Contact · Orange County, CA
          </p>
          <h1
            data-hero-stagger
            className="font-heading font-extrabold text-[#FAFAF7] uppercase tracking-tight leading-[0.98] max-w-4xl"
            style={{fontSize: 'clamp(2.35rem, 4.8vw, 4.3rem)'}}
          >
            PLUMBING CRAFT, SYSTEMS &amp; PROJECT ENQUIRIES.
          </h1>
          <p
            data-hero-stagger
            className="mt-6 text-base sm:text-lg text-[#EDF3F7]/85 max-w-2xl leading-relaxed"
          >
            Explore curated architectural plumbing plates across our core disciplines below. For James Benitez&apos;s live jobsite reels and on-site project photography ({BRAND.igPosts} posts), visit{' '}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#28B8C5] underline underline-offset-4 hover:text-[#FAFAF7]"
            >
              {BRAND.instagramHandle} on Instagram
            </a>
            .
          </p>
        </div>
      </section>

      {/* 2. OPEN PHOTOGRAPHY GALLERY (ZERO BOXED CARDS — ASYMMETRIC EDITORIAL LAYOUT) */}
      <section className="bg-[#FAFAF7] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Borderless Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter plumbing disciplines"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-8 border-b border-[#173B5C]/15"
          >
            {FILTER_OPTIONS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`border-0 bg-transparent px-0 py-2 font-heading font-bold text-sm uppercase tracking-[0.1em] whitespace-nowrap cursor-pointer transition-colors relative ${
                    active ? 'text-[#173B5C]' : 'text-[#293746]/60 hover:text-[#173B5C]'
                  }`}
                >
                  {filter}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#2869B2]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Open Asymmetric Photography Sequence */}
          <div className="mt-14 space-y-20 sm:space-y-24">
            {visibleItems.map((item, idx) => {
              const even = idx % 2 === 0;
              return (
                <article
                  key={item.id}
                  data-reveal
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div className={`lg:col-span-7 ${even ? 'lg:order-1' : 'lg:order-2'}`}>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Inspect ${item.title} full screen`}
                      className="w-full block border-0 bg-transparent p-0 text-left cursor-zoom-in group"
                    >
                      <EditorialImage
                        src={item.image.src}
                        alt={item.image.alt}
                        className="w-full aspect-[16/10]"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>

                  <div className={`lg:col-span-5 ${even ? 'lg:order-2' : 'lg:order-1'} flex flex-col gap-4`}>
                    <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2] tabular-nums">
                      0{idx + 1} · {item.category}
                    </p>
                    <h2
                      className="font-heading font-extrabold text-[#173B5C] leading-[1.06] tracking-tight"
                      style={{fontSize: 'clamp(1.65rem, 2.7vw, 2.35rem)'}}
                    >
                      {item.title}
                    </h2>
                    <p className="text-base text-[#293746] leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="pt-2">
                      <BorderlessCTA
                        label="INSPECT FULL FRAME"
                        tone="navy"
                        onClick={() => setLightboxIndex(idx)}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            data-reveal
            className="mt-20 pt-10 border-t border-[#173B5C]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <p className="text-sm text-[#293746]/85 max-w-2xl">
              Note on authenticity: Instagram restricts automated downloading of individual post photos without an authenticated login. The plates above illustrate the exact commercial, tankless, and slab leak disciplines James Benitez Plumbing executes—visit Instagram for James&apos;s genuine on-site videos and reels.
            </p>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-borderless text-[#173B5C] hover:text-[#2869B2] shrink-0"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>VIEW REAL PROJECTS ON INSTAGRAM</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. ABOUT JAMES BENITEZ PLUMBING & ORANGE COUNTY SERVICE AREA (Ice Grey) */}
      <section id="about" className="ambient-ice-band py-20 sm:py-28 border-y border-[#173B5C]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div data-reveal className="lg:col-span-6 flex flex-col gap-6">
              <BrandLogoLockup size="hero" />
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2]">
                Verified Business Profile
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.05] tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.85rem)'}}
              >
                James Benitez Plumbing — Orange County, California.
              </h2>
              <p className="text-base text-[#293746] leading-relaxed">
                Operating across Orange County under <strong className="text-[#173B5C]">{BRAND.instagramHandle}</strong>, James Benitez Plumbing centres on commercial plumbing systems, tankless water heater installations, and slab leak detection and repair.
              </p>
              <p className="text-sm text-[#293746]/85 leading-relaxed">
                {BRAND.bioClaim}
              </p>
              <div className="pt-2">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#173B5C] hover:text-[#2869B2]"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>CONNECT ON INSTAGRAM ({BRAND.instagramHandle})</span>
                </a>
              </div>
            </div>

            <div
              id="service-area"
              data-reveal
              className="lg:col-span-6 divide-y divide-[#173B5C]/15 border-t border-b border-[#173B5C]/15"
            >
              <div className="pb-5">
                <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#C98250] mb-2">
                  Orange County Service Area
                </p>
                <p className="text-base text-[#293746]">
                  Serving residential and commercial sites throughout North, Central, and Coastal Orange County.
                </p>
              </div>
              {ORANGE_COUNTY_REGIONS.map((item) => (
                <div key={item.region} className="py-5">
                  <h3 className="font-heading font-bold text-lg text-[#173B5C]">
                    {item.region}
                  </h3>
                  <p className="text-sm sm:text-base text-[#293746]/90 mt-1">
                    {item.cities}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FUNCTIONAL PROJECT ENQUIRY FORM + INSTAGRAM DM CTA (Warm White) */}
      <section id="enquiry" className="bg-[#FAFAF7] py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left Direct Instagram Column */}
            <div data-reveal className="lg:col-span-5 flex flex-col gap-6">
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#2869B2]">
                Request A Quote
              </p>
              <h2
                className="font-heading font-extrabold text-[#173B5C] leading-[1.04] tracking-tight"
                style={{fontSize: 'clamp(2rem, 3.4vw, 3rem)'}}
              >
                Tell us about your Orange County plumbing project.
              </h2>
              <p className="text-base text-[#293746] leading-relaxed">
                Complete the enquiry brief with your location, property type, and scope. You may attach up to three photographs of your current manifold, tankless wall location, or slab leak area.
              </p>

              <div className="pt-6 border-t border-[#173B5C]/15">
                <p className="font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#C98250] mb-2">
                  Prefer Direct Messaging?
                </p>
                <p className="text-sm text-[#293746] leading-relaxed mb-4">
                  No public phone number or email address is published yet—you can reach James directly via Instagram Direct Message anytime.
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#173B5C] hover:text-[#2869B2]"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>MESSAGE JAMES ON INSTAGRAM</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Hairline Form */}
            <div data-reveal className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="field-editorial"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(714) 555-0199"
                      className="field-editorial tabular-nums"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="field-editorial"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]"
                    >
                      Project Location (Orange County) *
                    </label>
                    <input
                      id="enquiry-location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Irvine, Newport Beach, Anaheim"
                      className="field-editorial"
                    />
                    {fieldErrors.location && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.location}</p>
                    )}
                  </div>
                </div>

                {/* Property Type & Service Required */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <span className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C] mb-3">
                      Property Type *
                    </span>
                    <div className="flex items-center gap-8 border-b border-[#B6C1CC] pb-2.5">
                      {(['Commercial', 'Residential'] as const).map((type) => (
                        <label
                          key={type}
                          className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#173B5C]"
                        >
                          <input
                            type="radio"
                            name="propertyType"
                            value={type}
                            checked={propertyType === type}
                            onChange={() => setPropertyType(type)}
                            className="accent-[#2869B2] w-4 h-4"
                          />
                          <span>{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]"
                    >
                      Service Required *
                    </label>
                    <select
                      id="enquiry-service"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="field-editorial cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.serviceRequired && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {fieldErrors.serviceRequired}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C]"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="enquiry-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe your commercial plumbing scope, tankless installation needs, or slab leak symptoms..."
                    className="field-editorial resize-y"
                  />
                  {fieldErrors.details && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.details}</p>
                  )}
                </div>

                {/* Optional Project Photographs */}
                <div>
                  <label
                    htmlFor="enquiry-photos"
                    className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#173B5C] mb-2"
                  >
                    Optional Project Photographs (Up to 3 JPG / PNG / WebP, max 2 MB each)
                  </label>
                  <div className="flex flex-wrap items-center gap-6 py-2">
                    <label
                      htmlFor="enquiry-photos"
                      className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#2869B2] hover:text-[#173B5C] cursor-pointer transition-colors"
                    >
                      <Upload className="w-4 h-4" aria-hidden="true" />
                      <span>Attach Photographs</span>
                    </label>
                    <input
                      id="enquiry-photos"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handlePhotoSelect}
                      className="sr-only"
                    />
                    {photos.length > 0 && (
                      <span className="text-xs text-[#293746]/80 tabular-nums">
                        {photos.length} / 3 attached
                      </span>
                    )}
                  </div>
                  {fieldErrors.photos && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.photos}</p>
                  )}

                  {photos.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-6">
                      {photos.map((photo, idx) => (
                        <div key={`${photo.name}-${idx}`} className="flex items-center gap-3">
                          <img
                            src={photo.dataUrl}
                            alt={`Selected upload ${photo.name}`}
                            className="w-16 h-16 object-cover bg-[#EDF3F7]"
                          />
                          <div className="text-xs">
                            <p className="font-medium text-[#173B5C] max-w-[140px] truncate">
                              {photo.name}
                            </p>
                            <p className="text-[#293746]/70 tabular-nums">{photo.sizeLabel}</p>
                            <button
                              type="button"
                              onClick={() => removePhoto(idx)}
                              className="mt-1 text-red-700 hover:underline border-0 bg-transparent p-0 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Borderless Submit Action */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cta-borderless text-[#173B5C] hover:text-[#2869B2] disabled:opacity-50"
                  >
                    <span>{submitting ? 'VALIDATING ENQUIRY...' : 'SUBMIT PROJECT ENQUIRY'}</span>
                    <span className="cta-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </button>
                </div>

                {/* Honest Server Status Output */}
                {submitResult && (
                  <div
                    role="status"
                    className={`pt-6 border-t-2 ${
                      submitResult.kind === 'delivered'
                        ? 'border-emerald-700 text-[#173B5C]'
                        : submitResult.kind === 'awaiting_smtp'
                          ? 'border-[#C98250] text-[#173B5C]'
                          : 'border-red-700 text-red-800'
                    }`}
                  >
                    <p className="font-heading font-bold text-sm uppercase tracking-[0.1em] mb-2">
                      {submitResult.kind === 'delivered'
                        ? `Enquiry Delivered · Ref ${submitResult.referenceId}`
                        : submitResult.kind === 'awaiting_smtp'
                          ? `Brief Validated · Ref ${submitResult.referenceId} (SMTP Email Pending Official Configuration)`
                          : 'Submission Notice'}
                    </p>
                    <p className="text-sm leading-relaxed text-[#293746]">
                      {submitResult.message}
                    </p>

                    {submitResult.kind === 'awaiting_smtp' && submitResult.briefText && (
                      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
                        <button
                          type="button"
                          onClick={() => handleCopyBrief(submitResult.briefText!)}
                          className="cta-borderless text-[#2869B2] hover:text-[#173B5C]"
                        >
                          {copiedBrief ? (
                            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{copiedBrief ? 'BRIEF COPIED' : 'COPY VALIDATED BRIEF'}</span>
                        </button>
                        <a
                          href={BRAND.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cta-borderless text-[#C98250] hover:text-[#173B5C]"
                        >
                          <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>SEND VIA INSTAGRAM DM</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX VIEWER (Triggered only on user click) */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#173B5C]/96 flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between text-[#FAFAF7]">
            <div>
              <p className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#28B8C5]">
                {activeLightboxItem.category}
              </p>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl mt-1">
                {activeLightboxItem.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close fullscreen view"
              className="w-11 h-11 flex items-center justify-center border-0 bg-transparent text-[#FAFAF7] hover:text-[#28B8C5] cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-1 my-6 flex items-center justify-center overflow-hidden">
            <img
              src={activeLightboxItem.image.src}
              alt={activeLightboxItem.image.alt}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <p className="text-sm text-[#EDF3F7]/85 max-w-2xl">
            {activeLightboxItem.summary}
          </p>
        </div>
      )}
    </div>
  );
};
