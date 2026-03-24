export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
  preferences: {
    favoriteCuisines: string[];
    dietaryRestrictions: string[];
    priceRange: string;
  };
  profile: {
    bio?: string;
    location?: string;
    birthday?: string;
    memberSince: string;
  };
  stats: {
    totalOrders: number;
    favoriteVenues: number;
    reviews: number;
  };
}

// Mock database - single user for demo
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Marcos Araújo',
    email: 'marcos@gmail.com',
    password: '12345678',
    phone: '+244 923 456 789',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100',
    preferences: {
      favoriteCuisines: ['Italian', 'Japanese', 'Angolan'],
      dietaryRestrictions: ['None'],
      priceRange: '$$$'
    },
    profile: {
      bio: 'Food enthusiast exploring the best culinary experiences in Luanda. Love trying new restaurants and sharing my discoveries.',
      location: 'Luanda, Angola',
      birthday: '1990-05-15',
      memberSince: '2023-01-15'
    },
    stats: {
      totalOrders: 47,
      favoriteVenues: 12,
      reviews: 23
    }
  }
];

// Authentication functions
export const authenticateUser = (email: string, password: string): User | null => {
  const user = mockUsers.find(u => u.email === email && u.password === password);
  return user || null;
};

export const getUserById = (id: string): User | null => {
  const user = mockUsers.find(u => u.id === id);
  return user || null;
};

export const updateUser = (id: string, updates: Partial<User>): User | null => {
  const userIndex = mockUsers.findIndex(u => u.id === id);
  if (userIndex === -1) return null;
  
  mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
  return mockUsers[userIndex];
};
