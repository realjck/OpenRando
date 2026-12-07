import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

/** Recenters the map on `center`, keeping the current zoom. */
export function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}
