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
          className="bg-zinc-900/90 backdrop-blur-xl p-4 rounded-2xl border border-purple-500/30 shadow-2xl pointer-events-auto"
        >
          <div className="flex items-center justify-between mb-4 bg-black/40 p-2.5 rounded-xl border border-white/5 gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400 truncate">Destination Found</span>
              <div className="text-xs sm:text-sm text-zinc-300 flex items-center flex-wrap gap-1">
                <span className="font-bold text-white">Quantum Attractor :</span>
                <span className="font-mono">{attractor.lat.toFixed(5)}, {attractor.lon.toFixed(5)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="bg-purple-500/20 px-1.5 py-0.5 rounded text-[10px] font-mono text-purple-300 border border-purple-500/30">
                ★ {attractor.densityScore.toFixed(2)}
              </div>
              <button
                onClick={onClose}
                className="w-6 h-6 flex items-center justify-center bg-black/20 hover:bg-black/40 rounded-full text-zinc-400 hover:text-white transition-colors border border-white/5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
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
