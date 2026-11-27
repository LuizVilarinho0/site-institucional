// Geometria do símbolo Kairos (ampulheta + K). Mesma usada em public/brand/*.svg.
export const MARK_W = 363;
export const MARK_H = 492;
/** Barras, haste e braço do K. */
export const MARK_FRAME = [
  { kind: 'rect', x: 0, y: 0, width: 363, height: 37, rx: 9 },
  { kind: 'rect', x: 0, y: 455, width: 363, height: 37, rx: 9 },
  { kind: 'rect', x: 17, y: 30, width: 74, height: 432, rx: 0 },
] as const;
export const MARK_ARM = 'M247 30H345L217 246L345 462H255L125 246Z';
/** Vidro da ampulheta: a areia é recortada por esta forma. */
export const MARK_GLASS = 'M103 37H235L113 246L243 455H103Z';
export const MARK_SAND_TOP = 'M103 142Q168 160 240 128L240 248L103 248Z';
export const MARK_SAND_BOTTOM = 'M103 443V392Q104 376 121 381Q175 402 252 441V443Z';
export const MARK_DROP = 'M107 302C107 302 101 311 101 316A6 6 0 0 0 113 316C113 311 107 302 107 302Z';
