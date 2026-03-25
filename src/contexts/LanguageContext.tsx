import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'pt' | 'en';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  'discover': { pt: 'Descobrir', en: 'Discover' },
  'aiChat': { pt: 'Chat IA', en: 'AI Chat' },
  'map': { pt: 'Mapa', en: 'Map' },
  'ordersNav': { pt: 'Pedidos', en: 'Orders' },
  'profile': { pt: 'Perfil', en: 'Profile' },

  // Header
  'searchVenues': { pt: 'Buscar restaurantes, vibes...', en: 'Search venues, vibes...' },
  'findSpot': { pt: 'Encontrar um lugar...', en: 'Find a spot...' },

  // Login
  'welcomeBack': { pt: 'Bem-vindo de volta!', en: 'Welcome back!' },
  'createAccount': { pt: 'Crie sua conta', en: 'Create your account' },
  'fullName': { pt: 'Nome completo', en: 'Full name' },
  'email': { pt: 'Email', en: 'Email' },
  'password': { pt: 'Senha', en: 'Password' },
  'signIn': { pt: 'Entrar', en: 'Sign in' },
  'signUp': { pt: 'Cadastrar', en: 'Sign up' },
  'noAccount': { pt: 'Não tem conta? Cadastre-se', en: "Don't have an account? Sign up" },
  'hasAccount': { pt: 'Já tem conta? Entre', en: 'Already have an account? Sign in' },
  'invalidCredentials': { pt: 'Email ou senha inválidos', en: 'Invalid email or password' },
  'errorOccurred': { pt: 'Ocorreu um erro. Tente novamente.', en: 'An error occurred. Please try again.' },
  'demoAccount': { pt: 'Conta Demo:', en: 'Demo Account:' },

  // Profile
  'personalInfo': { pt: 'Informações Pessoais', en: 'Personal Information' },
  'favoriteVenues': { pt: 'Lugares Favoritos', en: 'Favorite Venues' },
  'paymentMethods': { pt: 'Métodos de Pagamento', en: 'Payment Methods' },
  'rewardsProgram': { pt: 'Programa de Recompensas', en: 'Rewards Program' },
  'signOut': { pt: 'Sair da Conta', en: 'Sign Out' },
  'reviewsCount': { pt: 'Avaliações', en: 'Reviews' },
  'favoritesCount': { pt: 'Favoritos', en: 'Favorites' },
  'ordersCount': { pt: 'Pedidos', en: 'Orders' },

  // Personal Info Modal
  'nameLabel': { pt: 'Nome Completo', en: 'Full Name' },
  'phoneLabel': { pt: 'Telefone', en: 'Phone' },
  'locationLabel': { pt: 'Localização', en: 'Location' },
  'birthdayLabel': { pt: 'Data de Nascimento', en: 'Birthday' },
  'memberSince': { pt: 'Membro Desde', en: 'Member Since' },
  'bioLabel': { pt: 'Bio', en: 'Bio' },
  'preferencesLabel': { pt: 'Preferências', en: 'Preferences' },
  'favoriteCuisines': { pt: 'Culinárias Favoritas', en: 'Favorite Cuisines' },
  'priceRange': { pt: 'Faixa de Preço', en: 'Price Range' },
  'notProvided': { pt: 'Não informado', en: 'Not provided' },
  'noBio': { pt: 'Nenhuma bio informada', en: 'No bio provided' },
  'none': { pt: 'Nenhuma', en: 'None' },

  // Favorite Venues Modal
  'noFavorites': { pt: 'Você ainda não tem lugares favoritos', en: "You don't have favorite venues yet" },
  'exploreAdd': { pt: 'Explore e adicione seus restaurantes preferidos!', en: 'Explore and add your favorite restaurants!' },
  'openNow': { pt: 'Aberto agora', en: 'Open now' },
  'viewDetails': { pt: 'Ver detalhes', en: 'View details' },

  // Payment Methods Modal
  'default': { pt: 'Padrão', en: 'Default' },
  'setAsDefault': { pt: 'Definir padrão', en: 'Set as default' },
  'addNewMethod': { pt: 'Adicionar Novo Método', en: 'Add New Method' },
  'validity': { pt: 'Validade', en: 'Validity' },
  'card': { pt: 'Cartão', en: 'Card' },

  // Rewards Modal
  'rewardsTitle': { pt: 'Programa de Recompensas', en: 'Rewards Program' },
  'points': { pt: 'Pontos', en: 'Points' },
  'level': { pt: 'Nível', en: 'Level' },
  'nextLevel': { pt: 'pontos para o próximo nível', en: 'points to next level' },
  'availableRewards': { pt: 'Recompensas Disponíveis', en: 'Available Rewards' },
  'redeem': { pt: 'Resgatar', en: 'Redeem' },
  'unavailable': { pt: 'Indisponível', en: 'Unavailable' },
  'recentHistory': { pt: 'Histórico Recente', en: 'Recent History' },

  // Stories
  'stories': { pt: 'Histórias', en: 'Stories' },
  'new': { pt: 'NOVO', en: 'NEW' },

  // Vibes
  'romantic': { pt: '🕯️ Romântico', en: '🕯️ Romantic' },
  'liveMusic': { pt: '🎸 Música ao vivo', en: '🎸 Live Music' },
  'business': { pt: '👔 Negócios', en: '👔 Business' },
  'family': { pt: '👨‍👩‍👧‍👦 Família', en: '👨‍👩‍👧‍👦 Family' },
  'quickBite': { pt: '🍕 Quick Bite', en: '🍕 Quick Bite' },
  'rooftop': { pt: '🥂 Rooftop', en: '🥂 Rooftop' },

  // Trending
  'trendingNow': { pt: 'Em Alta Agora', en: 'Trending Now' },
  'popularVenues': { pt: 'Restaurantes Populares', en: 'Popular Venues' },
  'seeAll': { pt: 'Ver todos', en: 'See all' },

  // Venue Details
  'openingHours': { pt: 'Horários de Funcionamento', en: 'Opening Hours' },
  'bookTable': { pt: 'Reservar Mesa', en: 'Book Table' },
  'viewMenu': { pt: 'Ver Menu', en: 'View Menu' },
  'price': { pt: 'Preço', en: 'Price' },
  'distance': { pt: 'Distância', en: 'Distance' },
  'featuredDish': { pt: 'Prato Destaque', en: 'Featured Dish' },
  'basedOnReviews': { pt: 'Baseado em', en: 'Based on' },
  'reviewsText': { pt: 'Avaliações', en: 'reviews' },
  'sunday': { pt: 'Domingo', en: 'Sunday' },
  'mondayThursday': { pt: 'Seg - Qui', en: 'Mon - Thu' },
  'fridaySaturday': { pt: 'Sex - Sáb', en: 'Fri - Sat' },
  'closed': { pt: 'Fechado', en: 'Closed' },

  // Map
  'vibrantNight': { pt: 'Noite Vibrante', en: 'Vibrant Night' },
  'minimalist': { pt: 'Minimalista', en: 'Minimalist' },
  'cozyUnderground': { pt: 'Subsolo Aconchegante', en: 'Cozy Underground' },
  'rooftopView': { pt: 'Vista do Rooftop', en: 'Rooftop View' },
  'getDirections': { pt: 'Traçar Rota', en: 'Get Directions' },
  'callVenue': { pt: 'Ligar Restaurante', en: 'Call Venue' },

  // Chat
  'lazerfoodAi': { pt: 'LAZERFOOD IA', en: 'LAZERFOOD AI' },
  'tellMeCraving': { pt: 'Me diga o que você está desejando...', en: 'Tell me what you\'re craving...' },
  'typing': { pt: 'Digitando...', en: 'Typing...' },

  // Orders
  'yourActivity': { pt: 'Sua Atividade', en: 'Your Activity' },
  'recentOrders': { pt: 'Pedidos Recentes', en: 'Recent Orders' },
  'confirmed': { pt: 'Confirmado', en: 'Confirmed' },
  'completed': { pt: 'Concluído', en: 'Completed' },
  'cancelled': { pt: 'Cancelado', en: 'Cancelled' },

  // Common
  'away': { pt: 'de distância', en: 'away' },
  'currentLang': { pt: 'Português', en: 'English' },

  // Filters
  'filters': { pt: 'Filtros', en: 'Filters' },
  'clearFilters': { pt: 'Limpar Filtros', en: 'Clear Filters' },
  'categories': { pt: 'Categorias', en: 'Categories' },
  'vibes': { pt: 'Ambientes', en: 'Vibes' },
  'sortBy': { pt: 'Ordenar por', en: 'Sort by' },
  'results': { pt: 'resultados', en: 'results' },
  'noResults': { pt: 'Nenhum resultado encontrado', en: 'No results found' },
  'tryDifferentFilters': { pt: 'Tente filtros diferentes ou uma nova busca', en: 'Try different filters or a new search' },

  // All Venues Page
  'allVenues': { pt: 'Todos os Restaurantes', en: 'All Venues' },
  'venuesAvailable': { pt: 'restaurantes disponíveis', en: 'venues available' },
  'filteredFrom': { pt: 'filtrados de', en: 'filtered from' },
  'totalVenues': { pt: 'restaurantes totais', en: 'total venues' },
  'averageRating': { pt: 'avaliação média', en: 'average rating' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('lazerfood_language') as Language;
    if (savedLanguage && (savedLanguage === 'pt' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    console.log('LanguageContext: Changing language to:', lang);
    setLanguage(lang);
    localStorage.setItem('lazerfood_language', lang);
    console.log('LanguageContext: Language saved to localStorage');
  };

  const t = (key: string): string => {
    const translation = translations[key]?.[language];
    console.log(`Translating "${key}" to ${language}:`, translation || key);
    return translation || key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage: changeLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
