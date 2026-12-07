import { Compass, Info } from 'lucide-react';

/** Top bar with the app logo and the info button. */
export function Header({ onInfoClick }: { onInfoClick: () => void }) {
  return (
    <header className="absolute top-0 left-0 right-0 z-[1000] p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/20">
          <Compass className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-md">OpenRando</h1>
      </div>
      <button
        onClick={onInfoClick}
        className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white pointer-events-auto border border-white/10 cursor-pointer"
      >
        <Info className="w-5 h-5" />
      </button>
    </header>
  );
}
