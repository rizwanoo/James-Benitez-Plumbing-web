import React, {useState} from 'react';
import {ArrowRight, Wrench} from 'lucide-react';
import {BRAND, PageRoute} from '../data/siteData';

interface BorderlessLinkProps {
  label: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  tone?: 'light' | 'navy' | 'copper';
  className?: string;
}

export const BorderlessCTA: React.FC<BorderlessLinkProps> = ({
  label,
  onClick,
  href,
  external = false,
  tone = 'navy',
  className = '',
}) => {
  const toneClass =
    tone === 'light'
      ? 'text-[#FAFAF7] hover:text-[#28B8C5]'
      : tone === 'copper'
        ? 'text-[#C98250] hover:text-[#173B5C]'
        : 'text-[#173B5C] hover:text-[#2869B2]';

  const content = (
    <>
      <span>{label}</span>
      <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={`cta-borderless ${toneClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28B8C5] ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`cta-borderless ${toneClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28B8C5] ${className}`}
    >
      {content}
    </button>
  );
};

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  parallax?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  parallax = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EDF3F7] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          data-parallax={parallax ? 'true' : undefined}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#173B5C] via-[#293746] to-[#2869B2] text-[#FAFAF7]"
        >
          <Wrench className="w-8 h-8 text-[#28B8C5] mb-3" aria-hidden="true" />
          <p className="font-heading text-lg font-bold tracking-tight text-center max-w-md">{alt}</p>
        </div>
      )}
    </div>
  );
};

interface BrandMarkProps {
  size?: 'navbar' | 'footer' | 'hero';
  lightText?: boolean;
  onClick?: () => void;
}

export const BrandLogoLockup: React.FC<BrandMarkProps> = ({
  size = 'navbar',
  lightText = false,
  onClick,
}) => {
  const [logoError, setLogoError] = useState(false);

  const emblemSizes =
    size === 'footer'
      ? 'w-24 h-24 md:w-28 md:h-28'
      : size === 'hero'
        ? 'w-20 h-20 md:w-24 md:h-24'
        : 'w-12 h-12 sm:w-14 sm:h-14 lg:w-[72px] lg:h-[72px]';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="James Benitez Plumbing Home"
      className="group flex items-center gap-3.5 text-left border-0 bg-transparent p-0 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28B8C5]"
    >
      <div
        className={`${emblemSizes} shrink-0 transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_6px_16px_rgba(23,59,92,0.38)]`}
      >
        {!logoError ? (
          <img
            src={BRAND.logoSrc}
            alt="James Benitez Plumbing official emblem"
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#173B5C] text-[#FAFAF7] font-heading font-extrabold text-sm">
            JBP
          </div>
        )}
      </div>
      <span
        className={`font-heading font-extrabold uppercase tracking-tight whitespace-nowrap shrink-0 transition-colors duration-200 ${
          size === 'footer'
            ? 'text-xl md:text-2xl'
            : 'text-sm sm:text-base lg:text-lg'
        } ${lightText ? 'text-[#FAFAF7]' : 'text-[#173B5C]'}`}
      >
        JAMES BENITEZ PLUMBING
      </span>
    </button>
  );
};

export interface NavigateFn {
  (route: PageRoute, hash?: string): void;
}
