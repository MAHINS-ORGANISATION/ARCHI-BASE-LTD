import type { BoxShadowValue } from 'react-native';

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Single drop shadow (replaces shadowColor + shadowOffset + shadowOpacity + shadowRadius).
 */
export function dropShadow(
  color: string,
  opacity: number,
  offsetX: number,
  offsetY: number,
  blurRadius: number,
): ReadonlyArray<BoxShadowValue> {
  return [
    {
      offsetX,
      offsetY,
      blurRadius,
      color: color.startsWith('#') ? hexToRgba(color, opacity) : color,
    },
  ];
}
