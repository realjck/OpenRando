import { Car } from 'lucide-react';
import type { Mode } from '../constants/mode';
import { WalkingIcon } from './icons';

/** Left/right toggle switch between pedestrian and car travel modes. */
export function ModeSwitch({ mode, setMode }: { mode: Mode; setMode: (m: Mode) => void }) {
  const accent = '#8b5cf6';
  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <WalkingIcon className="w-5 h-5 transition-colors" style={{ color: mode === 'walk' ? accent : '#ffffff' }} />
      <button
        type="button"
        role="switch"
        aria-checked={mode === 'car'}
        aria-label="Travel mode"
        onClick={() => setMode(mode === 'walk' ? 'car' : 'walk')}
        className="relative w-12 h-6 rounded-full bg-zinc-800 border border-white/10 cursor-pointer transition-colors"
      >
        <span
          className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform"
          style={{ transform: mode === 'car' ? 'translateX(24px)' : 'translateX(0)' }}
        />
      </button>
      <Car className="w-5 h-5 transition-colors" style={{ color: mode === 'car' ? accent : '#ffffff' }} />
    </div>
  );
}
