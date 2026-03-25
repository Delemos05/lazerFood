import { Venue, Story, Category } from './types';

export const STORIES: Story[] = [
  { id: '1', name: 'Vibe Bar', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=200&h=200' },
  { id: '2', name: 'Sakura', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=200&h=200' },
  { id: '3', name: 'Lumière', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=200&h=200' },
  { id: '4', name: 'Grill House', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=200&h=200' },
  { id: '5', name: 'Napoli', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&h=200' },
];

export const VIBES = [
  'romantic',
  'liveMusic',
  'business',
  'family',
  'quickBite',
  'rooftop'
];

export const TRENDING_VENUES: Venue[] = [
  {
    id: '1',
    name: 'Skyline Luanda',
    category: 'Rooftop Lounge',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    description: 'As vistas mais exclusivas da baía combinadas com culinária fusion contemporânea.',
    isPremium: true,
    vibe: 'Rooftop Lounge'
  },
  {
    id: '2',
    name: 'Napoletana Hub',
    category: 'Quick Bite',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?auto=format&fit=crop&w=600&q=80',
    vibe: 'Quick Bite'
  },
  {
    id: '3',
    name: 'Iron & Oak',
    category: 'Negócios',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1550966842-2849a2202764?auto=format&fit=crop&w=600&q=80',
    vibe: 'Negócios'
  },
  {
    id: '4',
    name: 'Sakura Sushi',
    category: 'Alta Gastronomia',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4353?auto=format&fit=crop&w=600&q=80',
    description: 'Autêntica culinária japonesa com ingredientes frescos importados.',
    vibe: 'Romântico'
  },
  {
    id: '5',
    name: 'Jazz & Bourbon',
    category: 'Cocktail Bars',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80',
    description: 'Música ao vivo toda noite com os melhores clássicos do jazz.',
    vibe: 'Música ao Vivo'
  },
  {
    id: '6',
    name: 'Dolce Vita',
    category: 'Sobremesas',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80',
    description: 'Sobremesas artesanais italianas e cafés especiais.',
    vibe: 'Família'
  },
  {
    id: '7',
    name: 'Seafood Palace',
    category: 'Frutos do Mar',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1549692520-acc6669e2f95?auto=format&fit=crop&w=600&q=80',
    description: 'O mais fresco pescado e frutos do mar da costa.',
    vibe: 'Família'
  }
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Alta Gastronomia', icon: 'Utensils', color: 'text-green-400' },
  { id: '2', name: 'Cocktail Bars', icon: 'GlassWater', color: 'text-purple-400' },
  { id: '3', name: 'Sobremesas', icon: 'Cake', color: 'text-blue-400' },
  { id: '4', name: 'Frutos do Mar', icon: 'Fish', color: 'text-emerald-400' },
];
