/*
 * Brand configuration: the one place to change the PriFab logo.
 *
 * The site shows a plain text wordmark ("PriFab IT Solutions") until an
 * official logo file is configured here. To add the official logo:
 *   1. Put the files in public/brand/ (SVG preferred, transparent PNG fallback).
 *   2. Fill in `light` (and `dark` if the logo needs a version for dark
 *      backgrounds) below, with the artwork's real width and height.
 * Nothing else needs to change: the header, footer and admin sign-in all use
 * <BrandLogo>. Full steps: docs/LOGO.md.
 */

export interface LogoAsset {
  /** Preferred. Path under public/, e.g. '/brand/prifab-logo.svg'. */
  svg?: string;
  /** Transparent PNG fallback at 1x and 2x (2x at least twice the displayed size). */
  png?: string;
  png2x?: string;
  /**
   * Intrinsic proportions of the artwork (pixels or viewBox units). Used for
   * the width/height attributes so the logo keeps its aspect ratio and the
   * header does not shift while it loads. Never change these to "fit" a slot.
   */
  width: number;
  height: number;
}

/**
 * The logo that was on the site before V3.2 (237 × 66 px PNG, 474 × 132 px at
 * 2x). Kept so it can be restored in one line:
 *   logo: { light: PREVIOUS_PNG_LOGO, dark: null }
 * It is not used by default because it is not the high-resolution master
 * the owner will supply (V3.2 brief, section 3).
 */
export const PREVIOUS_PNG_LOGO: LogoAsset = {
  png: '/prifab-logo.png',
  png2x: '/prifab-logo@2x.png',
  width: 237,
  height: 66,
};

export interface BrandConfig {
  name: string;
  schemaLogo: string;
  wordmark: { primary: string; secondary: string };
  logo: {
    /** For light backgrounds (header, admin sign-in). null shows the text wordmark. */
    light: LogoAsset | null;
    /**
     * For dark backgrounds (footer). If null and `light` is set, the light logo
     * is shown on a white plate. If both are null, the wordmark is used.
     */
    dark: LogoAsset | null;
  };
}

export const BRAND: BrandConfig = {
  name: 'PriFab IT Solutions',
  /**
   * Logo URL given to search engines in structured data (Organization and
   * article publisher). Must be a raster image (PNG/JPG), at least 112 px.
   * Update it to the official PNG when it is supplied.
   */
  schemaLogo: 'https://prifabit.com/brand/prifab-logo-square.png',
  wordmark: { primary: 'PriFab', secondary: 'IT Solutions' },
  // Official PriFab logo (supplied December 2026). Masters in assets/brand/;
  // see docs/LOGO.md. SVG (sharp at any size), with 1x PNG 280 × 80 px and
  // 2x 559 × 160 px as the fallback. All include a small clear-space margin
  // so no edge of the PF symbol touches the edge of the image.
  logo: {
    light: { svg: '/brand/prifab-logo.svg', png: '/brand/prifab-logo.png', png2x: '/brand/prifab-logo@2x.png', width: 280, height: 80 },
    // Same artwork with the wordmark in white, for the dark footer.
    dark: { svg: '/brand/prifab-logo-dark.svg', png: '/brand/prifab-logo-dark.png', png2x: '/brand/prifab-logo-dark@2x.png', width: 280, height: 80 },
  },
};
