import { useState, useEffect } from 'react';
import { RefreshCw, LocateFixed, SquareParking } from 'lucide-react';
import { fetchQuantumNumbers, calculateAttractor, AttractorResult, IntentionType } from './services/quantumService';
import { fetchMapData, OverpassUnavailableError, ParkingPoint } from './services/mapDataService';
import { INTENTIONS } from './constants/intentions';
import { MODE_MULTIPLIER, type Mode } from './constants/mode';
import { Header } from './components/Header';
import { ImmersiveToggle } from './components/ImmersiveToggle';
import { AttractorCard } from './components/AttractorCard';
import { ControlPanel } from './components/ControlPanel';
import { IntentionModal } from './components/IntentionModal';
import { InfoModal } from './components/InfoModal';
import { MapView } from './components/map/MapView';

// Haversine distance in meters between two [lat, lon] points
const getDistance = (p1: [number, number], p2: [number, number]) => {
  const R = 6371e3; // Earth radius in meters
  const φ1 = p1[0] * Math.PI / 180;
  const φ2 = p2[0] * Math.PI / 180;
  const Δφ = (p2[0] - p1[0]) * Math.PI / 180;
  const Δλ = (p2[1] - p1[1]) * Math.PI / 180;
  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) *
    Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default function App() {
  const [startPos, setStartPos] = useState<[number, number]>([48.8566, 2.3522]); // Default Paris
  const [mode, setMode] = useState<Mode>('walk');
  const [radius, setRadius] = useState(1000); // Base (pedestrian) radius; car mode multiplies it
  const [attractor, setAttractor] = useState<AttractorResult | null>(null);
  const [showAttractorCard, setShowAttractorCard] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [selectedIntention, setSelectedIntention] = useState<IntentionType>('attractor');
  const [showIntentionModal, setShowIntentionModal] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [immersive, setImmersive] = useState(false);

  // Parking state
  const [showParking, setShowParking] = useState(false);
  const [parkingSpots, setParkingSpots] = useState<ParkingPoint[]>([]);
  const [loadingParking, setLoadingParking] = useState(false);

  const multiplier = MODE_MULTIPLIER[mode];
  const actualRadius = radius * multiplier; // Real radius in meters used for map, generation and display

  // Get user location on mount
  useEffect(() => {
    handleGetCurrentLocation();
  }, []);

  useEffect(() => {
    if (error?.includes("rate limit")) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Fetch parking spots near the attractor
  useEffect(() => {
    if (!showParking || !attractor) {
      setParkingSpots([]);
      return;
    }

    const fetchParking = async () => {
      setLoadingParking(true);
      try {
        const spots = await fetchMapData(
          attractor.lat,
          attractor.lon,
          1000 // Look within 1km of the attractor for parking spots
        );

        // Calculate distance from attractor to each parking spot
        const withDistance = spots.map(spot => ({
          ...spot,
          distance: getDistance([attractor.lat, attractor.lon], [spot.lat, spot.lon])
        }));

        // Sort by distance and take top 3
        withDistance.sort((a, b) => a.distance - b.distance);
        setParkingSpots(withDistance.slice(0, 3));
      } catch (err) {
        console.error("Error fetching parking spots near attractor:", err);
        setError(err instanceof OverpassUnavailableError
          ? "Parking service is temporarily unavailable. Try again later."
          : "Failed to load parking spots. Please try again.");
        setTimeout(() => setError(null), 5000);
      } finally {
        setLoadingParking(false);
      }
    };

    fetchParking();
  }, [showParking, attractor]);

  const handleGetCurrentLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setStartPos([position.coords.latitude, position.coords.longitude]);
          setError(null);
        },
        (err) => {
          console.error("Geolocation error:", err);
          setError("Unable to access your location. Check permissions.");
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const quantumNumbers = await fetchQuantumNumbers(2048);
      const result = calculateAttractor(startPos[0], startPos[1], actualRadius, quantumNumbers, selectedIntention);
      setAttractor(result);
      setShowAttractorCard(true);
    } catch (err) {
      console.error("Generation error:", err);
      setError("Error during generation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Moving the start point keeps the current destination until the next generation.
  // Ignored in immersive mode, where the map is for viewing only.
  const handleMapClick = (lat: number, lon: number) => {
    if (immersive) return;
    setStartPos([lat, lon]);
  };

  // Tapping the destination is an explicit request to see it, so it also leaves immersive mode
  const handleAttractorClick = () => {
    setImmersive(false);
    setShowAttractorCard(true);
  };

  const currentIntention = INTENTIONS.find(i => i.id === selectedIntention)!;

  // Overlays fade out in immersive mode; `invisible` also makes them unclickable.
  // The map attribution is left visible on purpose: CARTO requires it on the map at all times.
  const overlayVisibility = `transition-[opacity,visibility] duration-200 ${immersive ? 'invisible opacity-0' : ''}`;

  return (
    <div className="relative h-[100dvh] w-screen flex flex-col bg-black overflow-hidden">
      <div className={overlayVisibility}>
        <Header onLogoClick={() => setShowInfo(true)} />
      </div>
      <ImmersiveToggle active={immersive} onToggle={() => setImmersive(!immersive)} />

      {/* Map Container */}
      <div className="flex-1 relative">
        <MapView
          startPos={startPos}
          mode={mode}
          radius={actualRadius}
          attractor={attractor}
          showParking={showParking}
          parkingSpots={parkingSpots}
          onMapClick={handleMapClick}
          onAttractorClick={handleAttractorClick}
        />

        {/* Floating Action Buttons */}
        <div className={`absolute right-4 top-24 z-[1000] flex flex-col gap-3 ${overlayVisibility}`}>
          <button
            onClick={handleGetCurrentLocation}
            className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10 shadow-lg active:scale-95 transition-transform cursor-pointer"
            title="My position"
          >
            <LocateFixed className="w-6 h-6" />
          </button>

          <button
            onClick={() => setShowParking(!showParking)}
            className={`w-12 h-12 backdrop-blur-md rounded-full flex items-center justify-center border shadow-lg active:scale-95 transition-all cursor-pointer ${showParking
              ? 'bg-blue-600 text-white border-blue-400'
              : 'bg-white/10 text-white border-white/10'
              }`}
            title="Show nearby parking"
          >
            {loadingParking && showParking ? (
              <RefreshCw className="w-6 h-6 animate-spin" />
            ) : (
              <SquareParking className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className={`absolute bottom-0 left-0 right-0 z-[1000] p-4 pb-6 pointer-events-none ${overlayVisibility}`}>
        <div className="max-w-md mx-auto space-y-4">
          <AttractorCard
            attractor={attractor}
            open={showAttractorCard}
            onClose={() => setShowAttractorCard(false)}
          />
          <ControlPanel
            intention={currentIntention}
            onOpenIntentions={() => setShowIntentionModal(true)}
            mode={mode}
            setMode={setMode}
            radius={radius}
            setRadius={setRadius}
            actualRadius={actualRadius}
            loading={loading}
            onGenerate={handleGenerate}
            error={error}
            collapsed={panelCollapsed}
            onToggleCollapsed={() => setPanelCollapsed(!panelCollapsed)}
          />
        </div>
      </div>

      <IntentionModal
        open={showIntentionModal}
        selected={selectedIntention}
        onSelect={setSelectedIntention}
        onClose={() => setShowIntentionModal(false)}
      />

      <InfoModal open={showInfo} onClose={() => setShowInfo(false)} />
    </div>
  );
}
