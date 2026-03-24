import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, MapPin, Clock } from 'lucide-react';
import { Venue } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface VenueCardProps {
  venue: Venue;
  onClick: (venue: Venue) => void;
  key?: string;
}

export default function VenueCard({ venue, onClick }: VenueCardProps) {
  const { t } = useLanguage();

  return (
    <div
      className="bg-surface-low border border-white/5 rounded-3xl overflow-hidden cursor-pointer group hover:bg-surface-high transition-all hover:scale-[1.02]"
      onClick={() => onClick(venue)}
    >
      <div className="relative">
        <img
          src={venue.image}
          alt={venue.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        {venue.isPremium && (
          <div className="absolute top-3 right-3 bg-black/80 backdrop-blur px-2 py-1 rounded-full">
            <span className="text-[10px] font-bold text-primary-neon">PREMIUM</span>
          </div>
        )}
        <button className="absolute top-3 left-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart size={16} />
        </button>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg group-hover:text-primary-neon transition-colors">
            {venue.name}
          </h3>
          <p className="text-gray-400 text-sm">{venue.category}</p>
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <Star className="text-primary-neon fill-current" size={16} />
            <span className="font-bold">{venue.rating}</span>
          </div>
          {venue.vibe && (
            <span className="text-xs text-gray-500 bg-surface-highest px-2 py-1 rounded-full">
              {venue.vibe}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            <span>2.4 {t('away')}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{t('openNow')}</span>
          </div>
        </div>
        
        {venue.description && (
          <p className="text-sm text-gray-400 line-clamp-2">
            {venue.description}
          </p>
        )}
      </div>
    </div>
  );
}
