import { Navigation, ExternalLink, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { AttractorResult } from '../services/quantumService';

type AttractorCardProps = {
  attractor: AttractorResult | null;
  open: boolean;
  onClose: () => void;
};

/** Animated card showing the generated destination, rendered only when one exists and is open. */
export function AttractorCard({ attractor, open, onClose }: AttractorCardProps) {
  return (
    <AnimatePresence>
      {open && attractor && (
        <motion.div
          layout="position"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          className="relative bg-zinc-900/90 backdrop-blur-xl p-4 rounded-2xl border border-purple-500/30 shadow-2xl pointer-events-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 border border-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Right padding leaves room for the close button */}
          <div className="flex items-center gap-2 pr-8 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400 truncate">Destination Found</span>
            <div className="shrink-0 bg-purple-500/20 px-1.5 py-0.5 rounded text-[10px] font-mono text-purple-300 border border-purple-500/30">
              ★ {attractor.densityScore.toFixed(2)}
            </div>
          </div>

          <div className="mb-4 text-xs sm:text-sm text-zinc-300 truncate">
            <span className="font-bold text-white">Quantum Attractor :</span>{' '}
            <span className="font-mono">{attractor.lat.toFixed(5)}, {attractor.lon.toFixed(5)}</span>
          </div>

          <a
            href={attractor.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-purple-900/20"
          >
            <Navigation className="w-5 h-5" />
            Open in Maps
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
