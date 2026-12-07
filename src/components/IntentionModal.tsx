import { useState } from 'react';
import { Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { IntentionType } from '../services/quantumService';
import { INTENTIONS } from '../constants/intentions';

type IntentionModalProps = {
  open: boolean;
  selected: IntentionType;
  onSelect: (id: IntentionType) => void;
  onClose: () => void;
};

type Tooltip = { id: IntentionType; top: number; right: number };

/** Bottom-sheet list of intentions, each with a viewport-aware description tooltip. */
export function IntentionModal({ open, selected, onSelect, onClose }: IntentionModalProps) {
  const [activeTooltip, setActiveTooltip] = useState<Tooltip | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-md flex items-end justify-center p-4 pb-6"
          onClick={() => { onClose(); setActiveTooltip(null); }}
        >
          {/* Floating tooltip — rendered inside backdrop to escape overflow:hidden of modal card */}
          <AnimatePresence>
            {activeTooltip && (() => {
              const tip = INTENTIONS.find(i => i.id === activeTooltip.id)!;
              return (
                <motion.div
                  key={activeTooltip.id}
                  initial={{ opacity: 0, scale: 0.92, x: 6 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.92, x: 6 }}
                  transition={{ duration: 0.15 }}
                  onClick={e => e.stopPropagation()}
                  style={{
                    position: 'fixed',
                    top: activeTooltip.top,
                    right: activeTooltip.right,
                    zIndex: 3000,
                    maxWidth: '220px',
                    maxHeight: `${window.innerHeight - 28}px`,
                    overflowY: 'auto',
                    backgroundColor: '#1c1c1f',
                    border: `1px solid ${tip.color}35`,
                    borderLeft: `3px solid ${tip.color}`,
                    borderRadius: '12px',
                    padding: '10px 14px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
                  }}
                >
                  <p className="text-xs text-zinc-200 leading-relaxed">
                    {tip.description}
                  </p>
                </motion.div>
              );
            })()}
          </AnimatePresence>
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Choose your Intention</h2>
              <button
                onClick={onClose}
                className="w-7 h-7 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="overflow-y-auto max-h-[60vh] p-2 space-y-0.5 scrollbar-dark">
              {INTENTIONS.map(intention => {
                const isSelected = selected === intention.id;
                const isActive = activeTooltip?.id === intention.id;
                const { Icon } = intention;
                return (
                  <div key={intention.id} className="flex items-center gap-1">
                    <button
                      type="button"
                      className={`flex-1 text-left flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${isSelected ? 'bg-white/10 border border-white/15' : 'hover:bg-white/5 border border-transparent'
                        }`}
                      onClick={() => {
                        onSelect(intention.id);
                        onClose();
                        setActiveTooltip(null);
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${intention.color}20`,
                          border: `1px solid ${intention.color}40`,
                        }}
                      >
                        <Icon className="w-4 h-4" style={{ color: intention.color }} />
                      </div>
                      <span className={`flex-1 text-sm font-medium ${isSelected ? 'text-white' : 'text-zinc-300'
                        }`}>
                        {intention.name}
                      </span>
                      {isSelected && (
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: intention.color }}
                        />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        if (activeTooltip?.id === intention.id) {
                          setActiveTooltip(null);
                        } else {
                          const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
                          const TOOLTIP_H = 110;
                          const MARGIN = 14;
                          const idealTop = rect.top + rect.height / 2 - TOOLTIP_H / 2;
                          const clampedTop = Math.min(
                            Math.max(idealTop, MARGIN),
                            window.innerHeight - TOOLTIP_H - MARGIN
                          );
                          setActiveTooltip({
                            id: intention.id,
                            top: clampedTop,
                            right: window.innerWidth - rect.left + 8,
                          });
                        }
                      }}
                      className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${isActive ? 'bg-white/15 text-zinc-200' : 'hover:bg-white/10 text-zinc-500 hover:text-zinc-300'
                        }`}
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
