import { Story } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface StoriesProps {
  stories: Story[];
}

export default function Stories({ stories }: StoriesProps) {
  const { t } = useLanguage();
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
      {stories.map((story) => (
        <div
          key={story.id}
          className="flex-shrink-0 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-neon to-purple-500 p-0.5">
              <div className="w-full h-full rounded-full bg-surface-high p-0.5">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full rounded-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-surface-highest px-2 py-0.5 rounded-full border border-white/10">
              <span className="text-[10px] font-bold text-primary-neon">{t('new')}</span>
            </div>
          </div>
          <p className="text-xs text-center mt-2 text-gray-300 group-hover:text-white transition-colors">
            {story.name}
          </p>
        </div>
      ))}
    </div>
  );
}
