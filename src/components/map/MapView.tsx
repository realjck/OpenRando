import { MapContainer, TileLayer, Marker, Circle, Popup } from 'react-leaflet';
import { Navigation, ExternalLink } from 'lucide-react';
import type { AttractorResult } from '../../services/quantumService';
import type { ParkingPoint } from '../../services/mapDataService';
import type { Mode } from '../../constants/mode';
import { startIcon, attractorIcon, parkingIcon } from './markers';
import { MapController } from './MapController';
import { MapClickHandler } from './MapClickHandler';
import { ZoomController } from './ZoomController';

type MapViewProps = {
  startPos: [number, number];
  mode: Mode;
  radius: number;
  attractor: AttractorResult | null;
  showParking: boolean;
  parkingSpots: ParkingPoint[];
  onMapClick: (lat: number, lon: number) => void;
  onAttractorClick: () => void;
};

/** Leaflet map with the start point, radius circle, attractor and parking markers. */
export function MapView({
  startPos,
  mode,
  radius,
  attractor,
  showParking,
  parkingSpots,
  onMapClick,
  onAttractorClick,
}: MapViewProps) {
  return (
    <MapContainer
      center={startPos}
      zoom={14}
      zoomSnap={0}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
      attributionControl={true}
    >
      <TileLayer
        url={`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${import.meta.env.VITE_CARTO_KEY}`}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <MapController center={startPos} />
      <ZoomController mode={mode} center={startPos} />
      <MapClickHandler onMapClick={onMapClick} />

      <Marker position={startPos} icon={startIcon} />

      <Circle
        center={startPos}
        radius={radius}
        pathOptions={{ color: '#8b5cf6', weight: 1, fillColor: '#8b5cf6', fillOpacity: 0.1 }}
      />

      {attractor && (
        <Marker
          position={[attractor.lat, attractor.lon]}
          icon={attractorIcon}
          eventHandlers={{ click: onAttractorClick }}
        />
      )}

      {showParking && parkingSpots.map(spot => (
        <Marker key={spot.id} position={[spot.lat, spot.lon]} icon={parkingIcon}>
          <Popup>
            <div className="p-1">
              <div className="text-black font-bold mb-2">{spot.name}</div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 !text-white text-[10px] font-bold py-1.5 px-3 rounded-lg transition-colors no-underline"
              >
                <Navigation className="w-3 h-3 text-white" />
                <span className="text-white">Maps</span>
                <ExternalLink className="w-2.5 h-2.5 text-white" />
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
