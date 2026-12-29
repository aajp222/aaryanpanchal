import type { Melt } from './melt';

/** Centre x, centre y, radius, and 0 for his red sun up to 1 for the gold one. */
export type Disc = [number, number, number, number];

/**
 * One memory. `v` is how many screens have been scrolled since it began: a
 * little below 0 while it fades in, a little past `len` while it fades out.
 */
export type Scene = {
  /** Paints the whole canvas. Left out when the memory is only photographs. */
  draw?(v: number, len: number, sun: Disc, dt: number, night: number): void;
  /** Photographs, poured over the canvas. `a` is how visible the memory is. */
  pour?(melt: Melt | null, v: number, len: number, a: number): void;
  /** Where the sun or moon stands. */
  disc?(v: number, len: number): Disc;
  /** Prefixes of the drawings it makes, so they can be thrown away afterwards. */
  sheets?: string[];
  /** Photo files to have ready before it starts. */
  photos?: string[];
};
