import { Venue } from '../types';
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Star, ArrowRight } from 'lucide-react';
import VenueCard from './VenueCard';

interface TrendingVenuesProps {
  venues: Venue[];
  onVenueClick: (venue: Venue) => void;
}

export default function TrendingVenues({ venues, onVenueClick }: TrendingVenuesProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-primary-neon font-bold text-[10px] uppercase tracking-[0.2em]">{t('trendingNow')}</span>
          <h2 className="font-headline text-3xl font-bold">{t('popularVenues')}</h2>
        </div>
        <button className="flex items-center gap-2 text-primary-neon hover:gap-3 transition-all">
          <span className="text-sm font-bold">{t('seeAll')}</span>
          <ArrowRight size={16} />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {venues.map((venue) => (
          <VenueCard
            venue={venue}
            onClick={onVenueClick}
            key={venue.id}
          />
        ))}
      </div>
    </div>
  );
}
