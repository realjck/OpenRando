import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import type { Mode } from '../../constants/mode';

// Adjust zoom so the radius circle keeps the same visible size when the mode
// switches (radius x10 in car mode). Each zoom level doubles scale, so a x10
// area change is log2(10) zoom levels.
const ZOOM_STEP = Math.log2(10);

export function ZoomController({ mode, center }: { mode: Mode; center: [number, number] }) {
  const map = useMap();
  const prevMode = useRef(mode);
  useEffect(() => {
    if (prevMode.current === mode) return;
    prevMode.current = mode;
    if (mode === 'car') {
      map.setZoom(map.getZoom() - ZOOM_STEP);
    } else {
      // Zooming back in: recenter on the circle so it stays framed
      map.setView(center, map.getZoom() + ZOOM_STEP);
    }
  }, [mode, center, map]);
  return null;
}
