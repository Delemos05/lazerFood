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
  }
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Alta Gastronomia', icon: 'Utensils', color: 'text-green-400' },
  { id: '2', name: 'Cocktail Bars', icon: 'GlassWater', color: 'text-purple-400' },
  { id: '3', name: 'Sobremesas', icon: 'Cake', color: 'text-blue-400' },
  { id: '4', name: 'Frutos do Mar', icon: 'Fish', color: 'text-emerald-400' },
];
