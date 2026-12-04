import React from 'react';
import { SOCIAL_LINKS } from '../data/mockData';

interface SocialLinksProps {
  variant?: 'footer' | 'mobile-menu';
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ variant = 'footer' }) => {
  const isMenu = variant === 'mobile-menu';

  return (
    <div
      className={`flex items-center gap-3 ${
        isMenu ? 'flex-wrap pt-3 border-t border-stone-200' : ''
      }`}
    >
      {/* Instagram */}
      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de Grupo Global Agronext"
        className="min-h-[48px] min-w-[48px] px-3 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 hover:text-stone-950 transition-colors inline-flex items-center justify-center gap-2 text-xs font-semibold"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
        <span className={isMenu ? 'inline' : 'hidden sm:inline'}>Instagram</span>
      </a>

      {/* Facebook */}
      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de Grupo Global Agronext"
        className="min-h-[48px] min-w-[48px] px-3 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 hover:text-stone-950 transition-colors inline-flex items-center justify-center gap-2 text-xs font-semibold"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
        </svg>
        <span className={isMenu ? 'inline' : 'hidden sm:inline'}>Facebook</span>
      </a>

      {/* WhatsApp Business */}
      <a
        href={SOCIAL_LINKS.whatsappBusiness}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Business de Grupo Global Agronext"
        className="min-h-[48px] min-w-[48px] px-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 transition-colors inline-flex items-center justify-center gap-2 text-xs font-bold"
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-current shrink-0 text-emerald-700" aria-hidden="true">
          <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.46 1.714 6.404L3.2 28.8l6.564-1.72a12.742 12.742 0 0 0 6.24 1.62h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.712 12.712 0 0 0 16.004 3.2zm7.482 18.23c-.314.886-1.824 1.694-2.518 1.798-.64.096-1.45.136-2.34-.146-.54-.172-1.232-.402-2.12-.786-3.726-1.608-6.16-5.36-6.346-5.608-.186-.248-1.516-2.018-1.516-3.85 0-1.832.96-2.732 1.3-3.104.34-.372.742-.464.99-.464.248 0 .496.002.712.012.228.01.534-.086.836.64.31.744 1.054 2.572 1.146 2.758.092.186.154.402.03.65-.124.248-.186.402-.372.62-.186.216-.39.484-.558.65-.186.186-.38.388-.164.76.216.372.962 1.588 2.066 2.572 1.42 1.266 2.616 1.658 2.988 1.844.372.186.588.154.804-.092.216-.248.928-1.084 1.176-1.456.248-.372.496-.31.836-.186.34.124 2.168 1.022 2.54 1.208.372.186.62.278.712.434.092.154.092.898-.222 1.784z" />
        </svg>
        <span>WhatsApp Business</span>
      </a>
    </div>
  );
};
