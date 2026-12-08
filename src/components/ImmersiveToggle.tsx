import { EyeIcon } from './icons';

/** Top-right button switching immersive mode (map only, no overlays). Stays visible in both modes. */
export function ImmersiveToggle({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label="Immersive mode"
      title="Immersive mode"
      className={`absolute top-3 right-4 z-[1000] w-12 h-12 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-lg active:scale-95 transition-all cursor-pointer ${active
        ? 'bg-black/40 border-2 border-purple-500'
        : 'bg-white/10 border border-white/10'
        }`}
    >
      <EyeIcon className="w-6 h-6" />
    </button>
  );
}
