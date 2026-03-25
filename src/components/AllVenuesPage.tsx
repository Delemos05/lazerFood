import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search } from 'lucide-react';
import { Venue } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import VenueCard from './VenueCard';
import FilterBar from './FilterBar';
import { Star } from 'lucide-react';

interface AllVenuesPageProps {
  venues: Venue[];
  onVenueClick: (venue: Venue) => void;
  onBack: () => void;
}

export default function AllVenuesPage({ venues, onVenueClick, onBack }: AllVenuesPageProps) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  // Estados para filtragem e pesquisa
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedVibe, setSelectedVibe] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  // Filtrar e ordenar os venues
  const filteredAndSortedVenues = venues.filter(venue => {
    // Filtrar por termo de pesquisa
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      if (!venue.name.toLowerCase().includes(searchLower) &&
          !venue.category.toLowerCase().includes(searchLower) &&
          !venue.description?.toLowerCase().includes(searchLower) &&
          !venue.vibe?.toLowerCase().includes(searchLower)) {
        return false;
      }
    }

    // Filtrar por categoria
    if (selectedCategory && venue.category !== selectedCategory) {
      return false;
    }

    // Filtrar por vibe
    if (selectedVibe && venue.vibe !== selectedVibe) {
      return false;
    }

    return true;
  }).sort((a, b) => {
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

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen pb-32"
    >
      {/* Header */}
      <div 
        className="sticky top-0 z-40 transition-all duration-300"
        style={{
          backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(10, 10, 10, 0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={onBack}
              className="p-2 rounded-full hover:bg-surface-high transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="font-headline text-2xl font-bold">
              {t('allVenues')}
            </h1>
          </div>
          
          {/* Barra de Pesquisa */}
          <div className="relative">
            <Search 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-300" 
              size={18} 
              style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}
            />
            <input
              type="text"
              placeholder={t('searchVenues')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full py-2.5 pl-10 pr-4 text-sm transition-all duration-300 focus:outline-none focus:ring-0"
              style={{
                backgroundColor: theme === 'light' ? '#f1f5f9' : '#1a1a1a',
                color: theme === 'light' ? '#0f172a' : '#f8fafc',
                border: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.1)',
                placeholderColor: theme === 'light' ? '#64748b' : '#94a3b8'
              }}
            />
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 max-w-5xl mx-auto">
        {/* Estatísticas */}
        <div className="mb-6 p-4 rounded-2xl bg-surface-high border border-white/5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-xl font-bold mb-1">
                {filteredAndSortedVenues.length} {t('venuesAvailable')}
              </h2>
              <p className="text-gray-400 text-sm">
                {filteredAndSortedVenues.length !== venues.length && 
                  `${t('filteredFrom')} ${venues.length} ${t('totalVenues')}`
                }
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-primary-neon">
                <Star size={16} className="fill-current" />
                <span className="font-bold">
                  {(venues.reduce((acc, venue) => acc + venue.rating, 0) / venues.length).toFixed(1)}
                </span>
              </div>
              <p className="text-gray-400 text-xs">{t('averageRating')}</p>
            </div>
          </div>
        </div>

        {/* Barra de Filtros */}
        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedVibe={selectedVibe}
          onVibeChange={setSelectedVibe}
          sortBy={sortBy}
          onSortChange={setSortBy}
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
    </motion.div>
  );
}
