import { Story } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface StoriesProps {
  stories: Story[];
}

export default function Stories({ stories }: StoriesProps) {
  const { t } = useLanguage();
  const [viewingStory, setViewingStory] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleStoryClick = (storyId: string) => {
    const index = stories.findIndex(s => s.id === storyId);
    setViewingStory(storyId);
    setCurrentIndex(index);
  };

  const handleCloseStory = () => {
    setViewingStory(null);
    setCurrentIndex(0);
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setViewingStory(stories[newIndex].id);
    }
  };

  const goToNext = () => {
    if (currentIndex < stories.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setViewingStory(stories[newIndex].id);
    } else {
      // Se for o último story, fecha ao avançar
      handleCloseStory();
    }
  };

  // Suporte a teclado
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!viewingStory) return;
      
      if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'Escape') {
        handleCloseStory();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [viewingStory, currentIndex]);

  return (
    <>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        {stories.map((story) => (
          <div
            key={story.id}
            className="flex-shrink-0 cursor-pointer group"
            onClick={() => handleStoryClick(story.id)}
          >
            <div className="relative">
              {/* Aumentar diâmetro e adicionar animação de hover */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-neon to-purple-500 p-0.5 group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full rounded-full bg-surface-high p-0.5">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full rounded-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              {/* Indicador de novo story com melhor posicionamento */}
              {story.id === '1' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-surface-highest px-2 py-0.5 rounded-full border border-white/10">
                  <span className="text-[10px] font-bold text-primary-neon">{t('new')}</span>
                </div>
              )}
            </div>
            <p className="text-xs text-center mt-2 text-gray-300 group-hover:text-white transition-colors max-w-[80px] truncate">
              {story.name}
            </p>
          </div>
        ))}
      </div>

      {/* Modal/Overlay para visualizar story (similar ao Instagram) */}
      {viewingStory && (
        <div 
          className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center"
          onClick={handleCloseStory}
        >
          <div 
            className="relative max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do story */}
            <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-neon to-purple-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-surface-high p-0.5">
                    <img
                      src={stories[currentIndex]?.image}
                      alt=""
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {stories[currentIndex]?.name}
                  </p>
                  <p className="text-white/70 text-xs">Há 2 horas</p>
                </div>
              </div>
              <button 
                className="text-white/70 hover:text-white transition-colors z-30"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCloseStory();
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Conteúdo do story com áreas clicáveis */}
            <div className="relative aspect-[9/16] bg-black rounded-lg overflow-hidden">
              <img
                src={stories[currentIndex]?.image}
                alt=""
                className="w-full h-full object-contain"
              />
              
              {/* Área clicável esquerda (recuar) */}
              <button
                className="absolute left-0 top-0 w-1/3 h-full cursor-pointer z-20 flex items-center justify-start pl-4 opacity-0 hover:opacity-100 transition-opacity"
                onClick={goToPrevious}
                disabled={currentIndex === 0}
              >
                <div className="bg-black/50 rounded-full p-2">
                  <ChevronLeft className="w-6 h-6 text-white" />
                </div>
              </button>
              
              {/* Área clicável direita (avançar) */}
              <button
                className="absolute right-0 top-0 w-1/3 h-full cursor-pointer z-20 flex items-center justify-end pr-4 opacity-0 hover:opacity-100 transition-opacity"
                onClick={goToNext}
              >
                <div className="bg-black/50 rounded-full p-2">
                  <ChevronRight className="w-6 h-6 text-white" />
                </div>
              </button>
            </div>
            
            {/* Barra de progresso */}
            <div className="absolute top-4 left-4 right-4 flex gap-1">
              {stories.map((_, index) => (
                <div
                  key={index}
                  className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
                >
                  <div 
                    className="h-full bg-white rounded-full transition-all duration-300"
                    style={{
                      width: index === currentIndex ? '100%' : index < currentIndex ? '100%' : '0%'
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Indicador de navegação */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 px-3 py-1 rounded-full">
              <p className="text-white text-xs font-medium">
                {currentIndex + 1} / {stories.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
