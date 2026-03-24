export interface Venue {
  id: string;
  name: string;
  category: string;
  rating: number;
  image: string;
  description?: string;
  isPremium?: boolean;
  vibe?: string;
}

export interface Story {
  id: string;
  name: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}
