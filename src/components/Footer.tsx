import React from 'react';
import {Instagram} from 'lucide-react';
import {BRAND} from '../data/siteData';
import {BorderlessCTA, BrandLogoLockup, NavigateFn} from './EditorialPrimitives';

interface FooterProps {
  onNavigate: NavigateFn;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  return (
    <footer className="bg-[#173B5C] text-[#FAFAF7] pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAFAF7]/15">
          {/* Brand Lockup & Positioning */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <BrandLogoLockup
              size="footer"
              lightText
              onClick={() => onNavigate('/')}
            />
            <p className="text-[#EDF3F7]/85 text-base leading-relaxed max-w-md">
              Commercial plumbing, tankless water heater installations, and specialised slab leak services serving Orange County, California.
            </p>
            <p className="text-xs text-[#B6C1CC] leading-relaxed max-w-md">
              {BRAND.bioClaim}
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <p className="font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#28B8C5] mb-2">
              Services &amp; Pages
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-left border-0 bg-transparent p-0 py-1 text-sm font-medium text-[#FAFAF7]/85 hover:text-[#28B8C5] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/commercial-plumbing')}
              className="text-left border-0 bg-transparent p-0 py-1 text-sm font-medium text-[#FAFAF7]/85 hover:text-[#28B8C5] transition-colors cursor-pointer"
            >
              Commercial Plumbing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tankless-slab-leaks', 'tankless')}
              className="text-left border-0 bg-transparent p-0 py-1 text-sm font-medium text-[#FAFAF7]/85 hover:text-[#28B8C5] transition-colors cursor-pointer"
            >
              Tankless Specialist
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tankless-slab-leaks', 'slab-leaks')}
              className="text-left border-0 bg-transparent p-0 py-1 text-sm font-medium text-[#FAFAF7]/85 hover:text-[#28B8C5] transition-colors cursor-pointer"
            >
              Slab Leak Specialist
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/our-work-contact', 'work')}
              className="text-left border-0 bg-transparent p-0 py-1 text-sm font-medium text-[#FAFAF7]/85 hover:text-[#28B8C5] transition-colors cursor-pointer"
            >
              Our Work &amp; About
            </button>
          </div>

          {/* Direct Contact & Instagram */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <p className="font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#28B8C5]">
              Orange County Enquiries
            </p>
            <p className="text-sm text-[#EDF3F7]/85 leading-relaxed">
              Submit a project brief online or message James directly via Instagram for commercial estimates, tankless retrofits, and slab leak inspections.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1">
              <BorderlessCTA
                label="REQUEST A PLUMBING QUOTE"
                tone="light"
                onClick={() => onNavigate('/our-work-contact', 'enquiry')}
              />
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-borderless text-[#C98250] hover:text-[#FAFAF7]"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Location Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B6C1CC]">
          <p>&copy; {new Date().getFullYear()} James Benitez Plumbing · Orange County, California</p>
          <p className="text-[#B6C1CC]/85">
            Commercial Plumbing · Tankless Specialist · Slab Leak Specialist
          </p>
        </div>
      </div>
    </footer>
  );
};
