import L from 'leaflet';

// Custom div icons avoid Leaflet's default image-based marker assets
export const startIcon = L.divIcon({
  html: `<div class="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
          <div class="w-2 h-2 bg-white rounded-full"></div>
        </div>`,
  className: '',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export const attractorIcon = L.divIcon({
  html: `<div class="w-8 h-8 bg-purple-600 rounded-full border-2 border-white shadow-xl flex items-center justify-center animate-pulse">
          <div class="w-3 h-3 bg-white rounded-full"></div>
        </div>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

export const parkingIcon = L.divIcon({
  html: `<div class="w-6 h-6 bg-zinc-800 rounded-lg border border-white/20 shadow-md flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>
        </div>`,
  className: '',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});
