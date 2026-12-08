import { RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

// Shared by the panel and the pill: ease-in on exit, ease-out on enter
const SWAP_ANIMATION = {
  initial: { y: 8, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { y: 8, opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
} as const;

/**
 * Generation panel: intention capsule, travel mode, radius and generate button.
 * When collapsed, only a small "Tap to expand" pill is shown.
 */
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
  collapsed,
  onToggleCollapsed,
}: ControlPanelProps) {
  // "wait": the outgoing view animates out fully before the other one animates in,
  // so the panel and the pill are never rendered together.
  // initial={false}: no animation on page load.
  return (
    <AnimatePresence mode="wait" initial={false}>
      {collapsed ? (
        <motion.div key="pill" {...SWAP_ANIMATION} className="flex justify-center">
          <button
            type="button"
            onClick={onToggleCollapsed}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-zinc-900/60 backdrop-blur-md border border-purple-500/60 text-purple-400 font-medium shadow-lg pointer-events-auto cursor-pointer hover:bg-zinc-900/80 active:scale-95 transition-all"
          >
            Tap to expand
            <ChevronUp className="w-5 h-5" />
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="panel"
          {...SWAP_ANIMATION}
          className="relative bg-zinc-900/90 backdrop-blur-xl p-5 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto"
        >
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label="Minimize panel"
            className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 border border-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </button>

          {/* Right padding leaves room for the minimize button */}
          <div className="flex items-center justify-between gap-2 pr-8 mb-4">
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
