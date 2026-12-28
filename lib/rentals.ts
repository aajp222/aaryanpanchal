/**
 * Gear rentals — the kit, the agreement, and where sign-outs go.
 *
 * Everything a renter sees lives here so the page stays layout and this file
 * stays the list. Add an item by adding an entry to GEAR.
 */

export type GearItem = {
  id: string;
  name: string;
  /** Mono eyebrow on the card, e.g. "Camera · DSLR". */
  kind: string;
  /** What comes in the bag. */
  includes: string[];
  /** One line on what it's good for. */
  goodFor: string;
  /** Rough value, used by the agreement as the replacement ceiling. Leave
   *  empty to keep it off the page. */
  value?: string;
};

export const GEAR: GearItem[] = [
  {
    id: 'nikon-d3400',
    name: 'Nikon D3400',
    kind: 'Camera · DSLR',
    includes: ['D3400 body', 'Standard zoom lens (18–55mm)', 'Telephoto zoom lens', 'Battery and charger', 'Strap'],
    goodFor: 'Trips, nature and mountains, sports from the sideline. The telephoto pulls far-off things close.',
  },
  {
    id: 'power-station-large',
    name: 'Power station, large',
    kind: 'Power',
    includes: ['Large power station', 'Charging cable'],
    goodFor: 'Events, shoots and campsites. Runs lights, speakers and laptops for hours away from an outlet.',
  },
  {
    id: 'power-station-small',
    name: 'Power station, small',
    kind: 'Power',
    includes: ['Small power station', 'Charging cable'],
    goodFor: 'Keeping phones, cameras and laptops charged on a long day out or a trip.',
  },
  {
    id: 'sd-cards',
    name: 'SD cards',
    kind: 'Storage',
    includes: ['SD card (wiped before pickup)', 'Card case'],
    goodFor: 'Anything you shoot on the cameras above. Copy your photos off before you return it.',
  },
];

/**
 * Where a submitted sign-out goes. Paste the Google Apps Script web app URL
 * here (see scripts/rentals-sheet.gs). While it's empty the form falls back
 * to opening a pre-filled email, so it still works on day one.
 */
export const SIGNOUT_ENDPOINT = process.env.NEXT_PUBLIC_RENTALS_ENDPOINT ?? '';

/** The same address the rest of the site already lists publicly. */
export const RENTALS_EMAIL = 'aaryanpanchal@icloud.com';

/** Bump when the agreement wording changes, so every row records which one was accepted. */
export const AGREEMENT_VERSION = '2026-12-draft-1';

/**
 * DRAFT — plain-language agreement. Not legal advice; worth a quick review
 * before it goes live.
 */
export const AGREEMENT: { title: string; body: string }[] = [
  {
    title: 'What this is',
    body: 'Aaryan is lending you the gear listed on your sign-out for the dates on it. Your first rental is free. You can only borrow gear for yourself, so please don’t pass it on to anyone else.',
  },
  {
    title: 'Condition at pickup',
    body: 'We check the gear together when you pick it up, and you note anything already scuffed, scratched or not working on the form. Anything noted there isn’t on you.',
  },
  {
    title: 'Looking after it',
    body: 'Keep it dry, keep it in its bag when you’re not using it, and don’t open it up or try to repair it yourself. If something goes wrong, text Aaryan straight away rather than trying to fix it.',
  },
  {
    title: 'If it breaks or goes missing',
    body: 'If the gear is damaged, lost or stolen while you have it, you agree to cover the cost of repairing it, or replacing it with the same or a similar used item if it can’t be repaired. Normal wear from careful use doesn’t count. Aaryan will show you the repair quote or replacement price, and you’ll agree together on how and when it’s paid.',
  },
  {
    title: 'Bringing it back',
    body: 'Return everything that went out: the gear, batteries, chargers, cables and cards, on or before your return date, or tell Aaryan if your plans change. Copy your photos off any SD card before you return it, because cards are wiped before the next person borrows them.',
  },
  {
    title: 'Your signature',
    body: 'Typing your full name and ticking the box below means you’ve read this and agree to it for this rental. If you’re under 18, a parent or guardian needs to agree too.',
  },
];
