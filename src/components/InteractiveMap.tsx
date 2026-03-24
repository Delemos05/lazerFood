import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Settings, Star, MapPin as MapPinIcon, Navigation } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface MapVenue {
  id: string;
  name: string;
  category: string;
  rating: number;
  image: string;
  distance: string;
  position: { top: string; left: string };
  tags: string[];
}

const mapVenues: MapVenue[] = [
  {
    id: '1',
    name: 'Shinjuku Neon Grill',
    category: 'Japanese • Grill',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    distance: '2.4km',
    position: { top: '35%', left: '25%' },
    tags: ['Japanese', 'Grill', 'Late Night']
  },
  {
    id: '2',
    name: 'Pulse Bar',
    category: 'Cocktail Bar',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    distance: '1.8km',
    position: { top: '20%', left: '65%' },
    tags: ['Cocktails', 'Music', 'Vibrant']
  },
  {
    id: '3',
    name: 'Sky Lounge',
    category: 'Rooftop',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    distance: '3.2km',
    position: { top: '60%', left: '40%' },
    tags: ['Rooftop', 'Views', 'Upscale']
  }
];

interface MapPinProps {
  venue: MapVenue;
  isActive: boolean;
  onClick: () => void;
  key?: string;
}

function MapPinComponent({ venue, isActive, onClick }: MapPinProps) {
  const { t } = useLanguage();
  
  const VIBES = [
    { id: '1', name: t('romantic'), color: 'text-pink-400' },
    { id: '2', name: t('liveMusic'), color: 'text-purple-400' },
    { id: '3', name: t('business'), color: 'text-blue-400' },
    { id: '4', name: t('family'), color: 'text-green-400' },
    { id: '5', name: t('quickBite'), color: 'text-orange-400' },
    { id: '6', name: t('rooftop'), color: 'text-cyan-400' },
  ];
  return (
    <div
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group ${isActive ? 'z-20' : 'z-10'}`}
      style={{ top: venue.position.top, left: venue.position.left }}
      onClick={onClick}
    >
      <div className="relative flex items-center justify-center">
        <div className={`w-4 h-4 rounded-full border-2 border-background transition-all duration-300 ${
          isActive ? 'bg-primary scale-150 shadow-[0_0_20px_rgba(0,255,65,0.6)]' : 'bg-primary hover:scale-110'
        }`} />
        {isActive && (
          <div className="absolute w-8 h-8 bg-primary/20 rounded-full animate-ping" />
        )}
      </div>
    </div>
  );
}

function VenueCard({ venue }: { venue: MapVenue }) {
  return (
    <div className="bg-surface-container-low/30 backdrop-blur-xl rounded-xl border border-white/5 p-4 shadow-2xl group overflow-hidden">
      <div className="relative h-40 rounded-lg overflow-hidden mb-4">
        <img 
          alt={venue.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          src={venue.image}
        />
        <div className="absolute top-3 right-3 bg-background/40 backdrop-blur-xl px-2 py-1 rounded text-[10px] font-black text-primary uppercase tracking-tighter">
          {venue.rating} ★
        </div>
      </div>
      <h3 className="font-headline text-lg font-bold text-white mb-1">{venue.name}</h3>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] text-primary font-bold uppercase tracking-widest">{venue.category}</span>
        <span className="w-1 h-1 rounded-full bg-white/20"></span>
        <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{venue.distance} Away</span>
      </div>
      <button className="w-full py-3 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-bold rounded-lg uppercase tracking-widest text-xs active:scale-95 transition-transform">
        View Menu
      </button>
    </div>
  );
}

export default function InteractiveMap() {
  const [selectedVenue, setSelectedVenue] = useState<MapVenue | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Vibrant Night');
  const { t } = useLanguage();

  const vibeFilters = [
    t('vibrantNight'),
    t('minimalist'), 
    t('cozyUnderground'),
    t('rooftopView')
  ];

  return (
    <div className="fixed inset-0 bg-background overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80" 
          alt="Map of Luanda" 
          className="w-full h-full object-cover opacity-30 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background" />
      </div>

      {/* Search & Filters Container */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 z-40">
        <div className="flex items-center gap-3 bg-surface-container-low/40 backdrop-blur-xl p-2 rounded-full border border-white/5 shadow-2xl">
          <div className="flex flex-1 items-center px-4 gap-3">
            <Search className="text-on-surface-variant" size={20} />
            <input 
              className="bg-transparent border-none focus:ring-0 focus:outline-none text-on-surface placeholder:text-on-surface-variant w-full font-body" 
              placeholder={t('findSpot')} 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="h-8 w-[1px] bg-white/10"></div>
          <button className="p-3 bg-primary text-on-primary-container rounded-full flex items-center justify-center active:scale-95 transition-transform">
            <Settings size={20} />
          </button>
        </div>
        
        {/* Quick Vibe Chips */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-2">
          {vibeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-none px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-white/5 transition-all ${
                activeFilter === filter
                  ? 'bg-secondary-container/80 backdrop-blur-xl text-on-secondary-container'
                  : 'bg-surface-container-highest/40 backdrop-blur-xl text-on-surface-variant'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Map Pins */}
      {mapVenues.map((venue) => (
        <MapPinComponent
          venue={venue}
          isActive={selectedVenue?.id === venue.id}
          onClick={() => setSelectedVenue(venue)}
          key={venue.id}
        />
      ))}

      {/* Current Location */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-background shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Navigation className="text-blue-500" size={16} />
        </div>
      </div>

      {/* Bottom Preview Carousel */}
      <div className="absolute bottom-32 left-0 w-full z-20">
        <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar">
          {mapVenues.map((venue) => (
            <div key={venue.id} className="flex-none w-80">
              <VenueCard venue={venue} />
            </div>
          ))}
        </div>
      </div>

      {/* Selected Venue Detail */}
      <AnimatePresence>
        {selectedVenue && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="absolute bottom-0 left-0 right-0 bg-surface-container/90 backdrop-blur-xl rounded-t-3xl border-t border-white/10 p-6 z-45"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-headline text-2xl font-bold text-white">{selectedVenue.name}</h3>
                <p className="text-primary font-bold text-sm uppercase tracking-widest">{selectedVenue.category}</p>
              </div>
              <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
                <Star className="text-primary" size={16} fill="currentColor" />
                <span className="text-primary font-bold">{selectedVenue.rating}</span>
              </div>
            </div>
            
            <div className="flex gap-2 mb-4">
              {selectedVenue.tags.map((tag) => (
                <span key={tag} className="bg-surface-container-highest px-3 py-1 rounded-full text-xs font-bold text-on-surface-variant">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-3 bg-primary text-on-primary-container font-bold rounded-xl uppercase tracking-widest text-xs active:scale-95 transition-transform">
                Get Directions
              </button>
              <button className="flex-1 py-3 bg-surface-container-highest text-white font-bold rounded-xl uppercase tracking-widest text-xs border border-white/5 active:scale-95 transition-transform">
                Call Venue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
