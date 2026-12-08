import { motion, AnimatePresence } from 'motion/react';
import { GithubIcon } from './icons';

declare const __APP_VERSION__: string;

/** "About OpenRando" modal with usage notes, app version and GitHub link. */
export function InfoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-zinc-900 border border-white/10 p-5 rounded-3xl max-w-sm w-full max-h-full flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-baseline justify-between mb-3 shrink-0">
              <h2 className="text-xl font-bold text-white">About OpenRando</h2>
              <span className="text-xs text-zinc-500">v{__APP_VERSION__}</span>
            </div>
            <div className="space-y-3 text-zinc-400 text-sm leading-relaxed overflow-y-auto min-h-0">
              <p>
                OpenRando uses your device's native Cryptographically Secure Random Number Generator to create unique destination points.
              </p>
              <p>
                The principle is to break your daily routine by guiding you toward areas of high "vibration", identified using a Kernel Density Estimation (KDE) computed from 256 to 1024 random GPS points depending on the chosen intention.
              </p>
              <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                <p className="text-xs font-bold text-purple-400 uppercase mb-1">How to use:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Define your starting point.</li>
                  <li>Choose between walking or driving.</li>
                  <li>Choose a travel purpose.</li>
                  <li>Select a radius (from 500 m to 50 km).</li>
                  <li>Generate your destination.</li>
                  <li>Set off on an adventure!</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 shrink-0">
              <a
                href="https://github.com/realjck/OpenRando"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white font-medium rounded-xl transition-colors border border-white/10"
              >
                <GithubIcon className="w-5 h-5" />
                GitHub
              </a>
              <button
                onClick={onClose}
                className="py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
