import { Compass, Info } from 'lucide-react';

/** Top bar with the app logo; clicking the logo opens the info modal. */
export function Header({ onLogoClick }: { onLogoClick: () => void }) {
  return (
    <header className="absolute top-0 left-0 right-0 z-[1000] p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
      <h1>
        <button
          type="button"
          onClick={onLogoClick}
          aria-label="About OpenRando"
          className="flex items-center gap-2 pointer-events-auto cursor-pointer"
        >
          <span className="relative w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/20">
            <Compass className="text-white w-6 h-6" />
            <Info aria-hidden="true" className="absolute -top-2.5 -right-4 w-3.5 h-3.5 text-white/70" />
          </span>
          <span className="text-xl font-bold tracking-tight text-white drop-shadow-md">OpenRando</span>
        </button>
      </h1>
    </header>
  );
}
