import { useMapEvents } from 'react-leaflet';

/** Forwards map clicks as coordinates, for manual start point selection. */
export function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lon: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}
