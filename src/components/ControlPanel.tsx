import { RefreshCw, ChevronDown } from 'lucide-react';
import type { IntentionMeta } from '../constants/intentions';
import type { Mode } from '../constants/mode';
import { ModeSwitch } from './ModeSwitch';
import { RadiusSlider } from './RadiusSlider';

type ControlPanelProps = {
  intention: IntentionMeta;
  onOpenIntentions: () => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  radius: number;
  setRadius: (val: number) => void;
  actualRadius: number;
  loading: boolean;
  onGenerate: () => void;
  error: string | null;
};

/** Generation panel: intention capsule, travel mode, radius and generate button. */
export function ControlPanel({
  intention,
  onOpenIntentions,
  mode,
  setMode,
  radius,
  setRadius,
  actualRadius,
  loading,
  onGenerate,
  error,
}: ControlPanelProps) {
  return (
    <div className="bg-zinc-900/90 backdrop-blur-xl p-5 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto">
      <div className="flex items-center justify-between gap-2 mb-4">
        <button
          onClick={onOpenIntentions}
          className="flex items-center gap-2 min-w-0 px-3 py-1.5 rounded-full border transition-all cursor-pointer hover:opacity-80 active:scale-95"
          style={{
            backgroundColor: `${intention.color}22`,
            borderColor: `${intention.color}55`,
          }}
        >
          <intention.Icon
            className="w-4 h-4 shrink-0"
            style={{ color: intention.color }}
          />
          <span className="text-sm font-medium truncate max-w-[140px]" style={{ color: intention.color }}>
            {intention.name}
          </span>
          <ChevronDown className="w-3 h-3 shrink-0" style={{ color: intention.color }} />
        </button>
        <ModeSwitch mode={mode} setMode={setMode} />
        <span className="shrink-0 text-sm font-bold text-purple-400">
          {mode === 'car' ? `${actualRadius / 1000}km` : `${actualRadius}m`}
        </span>
      </div>

      <RadiusSlider radius={radius} setRadius={setRadius} />

      <button
        onClick={onGenerate}
        disabled={loading}
        className={`w-full py-2.5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all cursor-pointer ${loading
          ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
          : 'bg-white text-black hover:bg-zinc-200 active:scale-[0.98]'
          }`}
      >
        {loading ? (
          <>
            <RefreshCw className="w-6 h-6 animate-spin" />
            Calculating...
          </>
        ) : (
          <>
            <RefreshCw className="w-6 h-6" />
            Generate Destination
          </>
        )}
      </button>

      {error && (
        <p className="mt-3 text-center text-xs text-red-400 font-medium">{error}</p>
      )}
    </div>
  );
}
