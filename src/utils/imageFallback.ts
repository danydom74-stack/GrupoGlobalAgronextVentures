import type { SyntheticEvent } from 'react';

const DEFAULT_FALLBACK_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <rect width="400" height="300" fill="#f5efe6"/>
      <rect x="20" y="20" width="360" height="260" rx="20" fill="#faf6ef" stroke="#d9c6aa" stroke-width="2"/>
      <polygon points="200,82 240,105 240,151 200,174 160,151 160,105" fill="#d97706" fill-opacity="0.18" stroke="#b85a1c" stroke-width="3"/>
      <text x="200" y="212" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#78350f">Grupo Global Agronext</text>
      <text x="200" y="236" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#92400e">Imagen de catálogo</text>
    </svg>`
  );

const LOGO_FALLBACK_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
      <rect width="64" height="64" rx="12" fill="#b85a1c"/>
      <polygon points="32,10 50,21 50,43 32,54 14,43 14,21" fill="none" stroke="#ffffff" stroke-width="3.5"/>
      <text x="32" y="37" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#ffffff">GA</text>
    </svg>`
  );

/**
 * Prevents broken image icons on static deploys by swapping to an inline SVG fallback
 * once and detaching onError to avoid infinite error loops.
 */
export function handleImageError(event: SyntheticEvent<HTMLImageElement>): void {
  const img = event.currentTarget;
  img.onerror = null;
  img.src = DEFAULT_FALLBACK_SVG;
}

export function handleLogoError(event: SyntheticEvent<HTMLImageElement>): void {
  const img = event.currentTarget;
  img.onerror = null;
  img.src = LOGO_FALLBACK_SVG;
}
