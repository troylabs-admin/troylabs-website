/**
 * Every TroyLabs sponsor and partner, in the order they appear on the homepage (src/components/sections/home/Sponsors.astro).
 * `w`/`h`: the logo's box as the designer drew it on DEMO's wall (Figma 7074:3693), so their relative sizes carry over;
 * for a new logo, pick a box with the logo's own proportions at a similar visual weight (most are ~190–300 × 30–100).
 * `file`: in src/assets/sponsors/ (new ones) or src/assets/figma/ (the designer's exports). White on transparent.
 */
export interface Sponsor { name: string; file: string; w: number; h: number; figma?: string }

export const SPONSORS: Sponsor[] = [
  { name: "USC Lloyd Greif Center for Entrepreneurial Studies", file: 'demo-sp-lloyd-greif.svg', w: 288.6, h: 65.5, figma: '7074:3107' },
  { name: "Type One Ventures", file: 'demo-sp-type-one.svg', w: 255, h: 83.5, figma: '7074:3694' },
  { name: "Microsoft for Startups", file: 'demo-sp-ms-startups.svg', w: 252.4, h: 96, figma: '7074:3190' },
  { name: "super{set}", file: 'demo-sp-superset.svg', w: 255.1, h: 47.2, figma: '7074:3205' },
  { name: "doorlist", file: 'demo-sp-doorlist.svg', w: 288.6, h: 75.9, figma: '7074:3233' },
  { name: "Rilla", file: 'demo-sp-rilla.svg', w: 296.4, h: 57.5, figma: '7074:3219' },
  { name: "Entrepreneurs First", file: 'demo-sp-ef.png', w: 270, h: 29.3, figma: '7074:3437' },
  { name: "Ditto", file: 'demo-sp-ditto.svg', w: 187.8, h: 59.6, figma: '7074:3427' },
  { name: "Framer", file: 'demo-sp-framer.svg', w: 288.6, h: 77.9, figma: '7074:3672' },
  { name: "Z Fellows", file: 'demo-sp-zfellows.svg', w: 288.6, h: 48.7, figma: '7074:3475' },
  { name: "Coca-Cola", file: 'demo-sp-cocacola.svg', w: 276.1, h: 90.3, figma: '7074:3462' },
  { name: "Final Boss Sour", file: 'demo-sp-finalboss.svg', w: 187.8, h: 99, figma: '7074:3660' },
  { name: "Monster Energy", file: 'demo-sp-monster.svg', w: 288.6, h: 72.8, figma: '7074:3571' },
  { name: "poppi", file: 'demo-sp-poppi.svg', w: 276.6, h: 98.5, figma: '7074:3582' },
];
