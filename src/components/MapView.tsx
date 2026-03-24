import { MapPin } from 'lucide-react';

export default function MapView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-primary-neon font-bold text-[10px] uppercase tracking-[0.2em]">Nearby</span>
          <h2 className="font-headline text-3xl font-bold">Explore the Map</h2>
        </div>
      </div>
      
      <div className="relative aspect-square md:aspect-video rounded-3xl bg-surface-low border border-white/5 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80" 
          alt="Map Placeholder" 
          className="w-full h-full object-cover opacity-50 grayscale"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-background/80 backdrop-blur-xl p-8 rounded-3xl border border-white/10 text-center space-y-4 max-w-xs">
            <MapPin className="text-primary-neon mx-auto" size={48} />
            <h3 className="font-headline text-xl font-bold">Interactive Map</h3>
            <p className="text-gray-400 text-sm">Find the best spots around you in real-time. Map integration coming soon.</p>
            <button className="w-full py-3 bg-primary-neon text-black font-black rounded-xl uppercase tracking-widest text-[10px]">
              Enable Location
            </button>
          </div>
        </div>
        
        {/* Mock Pins */}
        <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-primary-neon rounded-full shadow-[0_0_15px_rgba(0,255,65,0.8)] animate-pulse" />
        <div className="absolute top-1/2 left-2/3 w-4 h-4 bg-purple-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.8)] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse" />
      </div>
    </div>
  );
}
