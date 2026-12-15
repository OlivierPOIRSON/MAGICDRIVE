import type { CSSProperties } from 'react';

/** Place un bloc aux coordonnées de la maquette (en px sur une base 1672 × 941). */
export function at(x: number, y: number, w: number, h: number): CSSProperties {
  return { '--x': x, '--y': y, '--w': w, '--h': h } as CSSProperties;
}
