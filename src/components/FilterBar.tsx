import { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { CATEGORIES } from '../constants';

interface FilterBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedVibe: string;
  onVibeChange: (vibe: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const VIBES = [
  { id: 'romantic', name: 'Romântico' },
  { id: 'liveMusic', name: 'Música ao Vivo' },
  { id: 'business', name: 'Negócios' },
  { id: 'family', name: 'Família' },
  { id: 'quickBite', name: 'Quick Bite' },
  { id: 'rooftop', name: 'Rooftop' }
];

const SORT_OPTIONS = [
  { id: 'rating', name: 'Avaliação' },
  { id: 'name', name: 'Nome' },
  { id: 'category', name: 'Categoria' }
];

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedVibe,
  onVibeChange,
  sortBy,
  onSortChange
}: FilterBarProps) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = selectedCategory || selectedVibe || sortBy !== 'rating';

  const clearFilters = () => {
    onCategoryChange('');
    onVibeChange('');
    onSortChange('rating');
  };

  return (
    <div className="mb-6">
      {/* Botão para expandir/recolher filtros */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-surface-high hover:bg-surface-highest transition-all"
          style={{
            borderColor: theme === 'light' ? '#e2e8f0' : 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <Filter size={16} />
          <span className="text-sm font-medium">
            {t('filters')} {hasActiveFilters && `(${[selectedCategory, selectedVibe, sortBy !== 'rating' ? 'sort' : ''].filter(Boolean).length})`}
          </span>
        </button>
        
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <X size={14} />
            <span>{t('clearFilters')}</span>
          </button>
        )}
      </div>

      {/* Painel de filtros expandido */}
      {isExpanded && (
        <div className="space-y-4 p-4 rounded-2xl bg-surface-high border border-white/5">
          {/* Filtros de Categoria */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-300">{t('categories')}</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onCategoryChange('')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  !selectedCategory
                    ? 'bg-surface-highest text-primary-neon border-2 border-primary-neon'
                    : 'bg-surface-highest text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                Todos
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.name)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedCategory === category.name
                      ? 'bg-surface-highest text-primary-neon border-2 border-primary-neon'
                      : 'bg-surface-highest text-gray-400 hover:text-white border border-white/10'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Filtros de Vibe */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-300">{t('vibes')}</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onVibeChange('')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  !selectedVibe
                    ? 'bg-surface-highest text-primary-neon border-2 border-primary-neon'
                    : 'bg-surface-highest text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                Todos
              </button>
              {VIBES.map((vibe) => (
                <button
                  key={vibe.id}
                  onClick={() => onVibeChange(vibe.name)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedVibe === vibe.name
                      ? 'bg-surface-highest text-primary-neon border-2 border-primary-neon'
                      : 'bg-surface-highest text-gray-400 hover:text-white border border-white/10'
                  }`}
                >
                  {vibe.name}
                </button>
              ))}
            </div>
          </div>

          {/* Ordenação */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-300">{t('sortBy')}</h3>
            <div className="flex flex-wrap gap-2">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => onSortChange(option.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    sortBy === option.id
                      ? 'bg-surface-highest text-primary-neon border-2 border-primary-neon'
                      : 'bg-surface-highest text-gray-400 hover:text-white border border-white/10'
                  }`}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
