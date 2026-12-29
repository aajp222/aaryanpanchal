/**
 * The hub: a hill with a gate for everything Aaryan is working on.
 *
 * It is not part of this site, because this site and its code are public and
 * his plans aren't. It is a private page that only his own Claude account can
 * open or read. All that lives here is the way to it: spell "panchal" anywhere,
 * or type it at the first door of the life walk.
 */
export const HUB = 'https://claude.ai/artifact/3tSdGasLUeKwxcPotELaiH';

const BEEN = 'hub.been',
  OLD = 'fitchburg_crm_v1',
  SAVED = 'hub.old';
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // a private window just shows the gate every time
  }
};
const write = (key: string) => {
  try {
    localStorage.setItem(key, 'yes');
  } catch {
    /* as above */
  }
};

export const beenIn = () => read(BEEN) === 'yes';
export const rememberMe = () => write(BEEN);

/**
 * The lead tracker that used to be at /crm.html kept its list in the browser.
 * If anything was ever changed in it, this is that list, so it can be saved.
 */
export function oldList(): string | null {
  const raw = read(SAVED) ? null : read(OLD);
  if (!raw) return null;
  try {
    const rows = JSON.parse(raw);
    const touched = (r: Record<string, unknown>) => r.stage !== 'New' || !!r.notes || !!r.contact || !!r.email || Number(r.rank) > 25;
    return Array.isArray(rows) && (rows.length !== 25 || rows.some(touched)) ? raw : null;
  } catch {
    return null;
  }
}
export const oldListSaved = () => write(SAVED);

/** The gate the first time, and straight in after that. */
export const wayIn = () => (beenIn() && !oldList() ? HUB : '/panchal/');
