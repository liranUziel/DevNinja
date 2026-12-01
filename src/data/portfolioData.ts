/**
 * @fileoverview The site's content and its types: the projects, the blog
 * posts, the About page blocks and the Terminal Mode colour styles.
 *
 * Pages read this content through `content.ts`, so it can move to a CMS
 * later. Only `TerminalMode.tsx` still imports it directly.
 */

/** The site's three looks. Terminal Mode replaces the whole site. */
export type ThemeMode = 'light' | 'dark' | 'terminal';

/** A Terminal Mode colour style, described in {@link PHOSPHOR_STYLES}. */
export type PhosphorColor = 'green' | 'amber' | 'cyan' | 'modern';


/**
 * How each Terminal Mode colour style looks, and the text shown about it.
 * TerminalMode.tsx copies `hex`, `glowRgba` and `dimRgba` into the
 * `--term-*` CSS variables of index.css.
 */
export const PHOSPHOR_STYLES: Record<
  PhosphorColor,
  {
    name: string;
    hex: string;
    glowRgba: string;
    dimRgba: string;
    modelCode: string;
    lore: string;
  }
> = {
  green: {
    name: 'P31 Monochrome Green',
    hex: '#00FF41',
    glowRgba: 'rgba(0, 255, 65, 0.48)',
    dimRgba: 'rgba(0, 255, 65, 0.22)',
    modelCode: 'IBM 5151 / P39-P31 Phosphor',
    lore: 'Introduced on early 1970s mainframes and iconic on the IBM 5151 display (1981), P31 zinc-orthosilicate green phosphor peaks at 525nm—directly matching the human eye’s maximum scotopic sensitivity. Its long decay persistence reduced 50/60Hz flicker during late-night assembly debugging sessions.',
  },
  amber: {
    name: 'P3 Monochrome Amber',
    hex: '#FFB000',
    glowRgba: 'rgba(255, 176, 0, 0.48)',
    dimRgba: 'rgba(255, 176, 0, 0.22)',
    modelCode: 'DEC VT220 / P3 Phosphor',
    lore: 'Standardized across European ergonomics mandates in the mid-1980s and immortalized by the Digital Equipment Corporation VT220, P3 amber phosphor emits a warm 590nm wavelength that minimizes chromatic aberration in the human cornea, cutting eye strain during 12-hour UNIX operator shifts.',
  },
  cyan: {
    name: 'P4 / VFD Cool Cyan',
    hex: '#00FFFF',
    glowRgba: 'rgba(0, 255, 255, 0.48)',
    dimRgba: 'rgba(0, 255, 255, 0.22)',
    modelCode: 'Tektronix 4014 / VFD Phosphor',
    lore: 'Inspired by high-voltage Tektronix storage tube vector workstations and zinc-oxide vacuum fluorescent displays (VFDs), 505nm cyan phosphor delivered ultra-crisp wireframe CAD telemetry for aerospace and acoustic synthesizer instrumentation.',
  },
  modern: {
    name: 'Modern GPU Terminal (Alacritty / Ghostty)',
    hex: '#E6EDF3',
    glowRgba: 'rgba(88, 166, 255, 0)',
    dimRgba: 'rgba(88, 166, 255, 0.28)',
    modelCode: 'Metal / WebGPU Subpixel Anti-Aliased',
    lore: 'Modern GPU-accelerated terminal emulators (Alacritty, Kitty, Ghostty, Warp) bypass legacy teletypes and CRT phosphor bloom entirely—rendering crisp subpixel-antialiased glyphs directly from glyph atlases at 120Hz on deep slate (#0D1117) canvases.',
  },
};

