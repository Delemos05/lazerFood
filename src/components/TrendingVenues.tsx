import { Venue } from '../types';
import React, { useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Star, ArrowRight } from 'lucide-react';
import VenueCard from './VenueCard';
import FilterBar from './FilterBar';

interface TrendingVenuesProps {
  venues: Venue[];
  onVenueClick: (venue: Venue) => void;
  searchTerm: string;
  selectedCategory: string;
  selectedVibe: string;
  sortBy: string;
  onCategoryChange: (category: string) => void;
  onVibeChange: (vibe: string) => void;
  onSortChange: (sort: string) => void;
  onSeeAllClick: () => void;
}

export default function TrendingVenues({ 
  venues, 
  onVenueClick, 
  searchTerm,
  selectedCategory,
  selectedVibe,
  sortBy,
  onCategoryChange,
  onVibeChange,
  onSortChange,
  onSeeAllClick
}: TrendingVenuesProps) {
  const { t } = useLanguage();

  // Filtrar e ordenar os venues
  const filteredAndSortedVenues = useMemo(() => {
    let filtered = venues;

    // Filtrar por termo de pesquisa
    if (searchTerm) {
      filtered = filtered.filter(venue => 
        venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        venue.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        venue.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        venue.vibe?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoria
    if (selectedCategory) {
      filtered = filtered.filter(venue => 
        venue.category === selectedCategory
      );
    }

    // Filtrar por vibe
    if (selectedVibe) {
      filtered = filtered.filter(venue => 
        venue.vibe === selectedVibe
      );
    }

    // Ordenar
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return sorted;
  }, [venues, searchTerm, selectedCategory, selectedVibe, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-primary-neon font-bold text-[10px] uppercase tracking-[0.2em]">{t('trendingNow')}</span>
          <h2 className="font-headline text-3xl font-bold">
            {t('popularVenues')} 
            {filteredAndSortedVenues.length !== venues.length && (
              <span className="text-lg font-normal text-gray-400 ml-2">
                ({filteredAndSortedVenues.length} {t('results')})
              </span>
            )}
          </h2>
        </div>
        <button className="flex items-center gap-2 text-primary-neon hover:gap-3 transition-all" onClick={onSeeAllClick}>
          <span className="text-sm font-bold">{t('seeAll')}</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Barra de Filtros */}
      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        selectedVibe={selectedVibe}
        onVibeChange={onVibeChange}
        sortBy={sortBy}
        onSortChange={onSortChange}
      />
      
      {/* Mensagem de resultados vazios */}
      {filteredAndSortedVenues.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <Star size={48} className="mx-auto opacity-50" />
          </div>
          <h3 className="text-xl font-semibold mb-2">{t('noResults')}</h3>
          <p className="text-gray-400 text-sm">
            {t('tryDifferentFilters')}
          </p>
        </div>
      )}
      
      {/* Grid de Venues */}
      {filteredAndSortedVenues.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedVenues.map((venue) => (
            <VenueCard
              venue={venue}
              onClick={onVenueClick}
              key={venue.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
