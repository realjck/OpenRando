import { memo } from 'react';

/** Base (pedestrian) radius slider, in meters. */
export const RadiusSlider = memo(function RadiusSlider({
  radius,
  setRadius
}: {
  radius: number,
  setRadius: (val: number) => void
}) {
  return (
    <input
      type="range"
      min="500"
      max="5000"
      step="100"
      value={radius}
      onChange={(e) => setRadius(Number.parseInt(e.target.value))}
      className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 mb-6"
    />
  );
});
