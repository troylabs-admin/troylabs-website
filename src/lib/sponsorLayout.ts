/**
 * Home › Sponsors & partners (Charlotte and Bryan, 2026-11-29): every TroyLabs sponsor in one place, moved from the
 * bottom of DEMO to the homepage between the members globe and the executive board.
 *
 * The list lives in src/content/sponsors.ts: `w`/`h` are each logo's box as the designer drew it on DEMO's wall
 * (Figma 7074:3693), so their relative optical sizes carry over. This file turns the list into the section's
 * geometry — three per row, a short last row centred, SPONSOR US under the wall — and the section's height. The
 * home flight path (Flight.astro) and the fidelity suite (tests/fidelity) read that height from here, so adding a
 * sponsor is: drop the logo in src/assets/sponsors/ (or src/assets/figma/), add its line to sponsors.ts.
 * Pure TS on purpose: the Playwright suite imports it.
 */
import { SPONSORS, type Sponsor } from '../content/sponsors';
export { SPONSORS, type Sponsor };

/** page du where the section starts: the members section ends here and the executive board used to start */
export const SPONSOR_TOP = 4050;

const COLS = [235, 500.5, 766];   // column centres: 265.5 du apart, symmetric about the 1001 artboard's middle
const SCALE = 0.75;               // DEMO's two-column boxes, scaled to share a row with a third
const MAX_W = 220;                // and never wider than this, so neighbours keep a gap
const ROW0 = 150, PITCH = 120;    // row centres (section-relative du)
const HALF_ROW = 40;              // half the tallest scaled logo (99 × 0.75 ≈ 74), rounded up
export const TITLE_Y = 32;        // same distance from the section top as EXECUTIVE BOARD's title
export const PILL = { w: 296.2, h: 57.2, gap: 70, bottom: 90 } as const;   // DEMO's SPONSOR US pill (7074:3752)

const r1 = (n: number) => Math.round(n * 10) / 10;

export function sponsorLayout(sponsors: Sponsor[] = SPONSORS) {
  const rows = Math.ceil(sponsors.length / 3);
  const items = sponsors.map((s, i) => {
    const row = Math.floor(i / 3), col = i % 3, inRow = Math.min(3, sponsors.length - row * 3);
    const cx = inRow === 3 ? COLS[col] : inRow === 2 ? (COLS[col] + COLS[col + 1]) / 2 : COLS[1];
    const k = Math.min(SCALE, MAX_W / s.w);
    const w = s.w * k, h = s.h * k;
    return { ...s, x: r1(cx - w / 2), y: r1(ROW0 + row * PITCH - h / 2), w: r1(w), h: r1(h) };
  });
  const pillY = ROW0 + Math.max(0, rows - 1) * PITCH + HALF_ROW + PILL.gap;
  return { items, pillY, pillX: r1((1001 - PILL.w) / 2), height: Math.round(pillY + PILL.h + PILL.bottom) };
}

/** the section's height in du: everything below SPONSOR_TOP on the homepage moves down by this much */
export const SPONSOR_SECTION_H = sponsorLayout().height;
