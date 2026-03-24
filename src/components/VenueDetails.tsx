import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Heart, Star, Clock, Phone, MapPin, StarHalf } from 'lucide-react';
import { Venue } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface VenueDetailsProps {
  venue: Venue;
  onClose: () => void;
}

const mockDetails = {
  price: '$$$',
  distance: '1.2km',
  featuredDish: {
    name: 'Electric Eel Roll',
    image: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?auto=format&fit=crop&w=800&q=80',
    description: 'Specialty sushi roll with eel and roe'
  },
  rating: 4.8,
  totalReviews: 200,
  hours: {
    'Mon - Thu': '18:00 - 01:00',
    'Fri - Sat': '18:00 - 04:00',
    'Sunday': 'Closed'
  },
  features: [
    'Reservations Required',
    'Valet Parking',
    'Live Music',
    'Wine Selection'
  ]
};

function InfoTile({ icon, label, value, className = '' }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  className?: string;
}) {
  return (
    <div className={`bg-surface-container p-6 rounded-xl flex flex-col justify-center items-center text-center border border-white/5 ${className}`}>
      <div className="text-primary mb-2">{icon}</div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">{label}</p>
      <p className="font-headline text-2xl font-bold text-on-surface">{value}</p>
    </div>
  );
}

function ReviewStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  return (
    <div className="flex gap-1 mb-2">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={i} className="text-primary-container" size={20} fill="currentColor" />
      ))}
      {hasHalfStar && <StarHalf className="text-primary-container" size={20} fill="currentColor" />}
      {[...Array(5 - Math.ceil(rating))].map((_, i) => (
        <Star key={`empty-${i}`} className="text-primary-container" size={20} />
      ))}
    </div>
  );
}

export default function VenueDetails({ venue, onClose }: VenueDetailsProps) {
  const { t } = useLanguage();
  const details = mockDetails;

  return (
    <div className="fixed inset-0 bg-background text-white overflow-y-auto">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <img 
          src={venue.image} 
          alt={venue.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex gap-3">
            <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-colors">
              <Share2 size={20} />
            </button>
            <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-colors">
              <Heart size={20} />
            </button>
          </div>
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
        
        {/* Venue Info */}
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="font-headline text-4xl font-bold mb-2">{venue.name}</h1>
          <div className="flex items-center gap-4 text-white/80">
            <div className="flex items-center gap-1">
              <Star className="text-primary-neon fill-current" size={20} />
              <span className="font-bold">{venue.rating}</span>
            </div>
            <span>•</span>
            <span>{venue.category}</span>
            <span>•</span>
            <span>{details.distance} {t('away')}</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Details */}
      <div className="px-6 -mt-8 relative z-10 pb-20">
        <div className="grid grid-cols-4 gap-4">
          {/* Price Tile */}
          <InfoTile 
            icon={<span className="font-headline text-3xl">$$$</span>}
            label="Price"
            value={details.price}
            className="col-span-4 md:col-span-1"
          />
          
          {/* Distance Tile */}
          <InfoTile 
            icon={<MapPin />}
            label="Distance"
            value={details.distance}
            className="col-span-4 md:col-span-1"
          />
          
          {/* Featured Dish Tile */}
          <div className="col-span-4 md:col-span-2 h-[300px] relative rounded-xl overflow-hidden group">
            <img 
              alt="Signature Dish" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src={details.featuredDish.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Featured Dish</p>
              <h3 className="font-headline text-2xl font-bold text-white leading-none">
                {details.featuredDish.name}
              </h3>
            </div>
          </div>
          
          {/* Reviews Tile */}
          <div className="col-span-4 md:col-span-1 bg-surface-container-high p-8 rounded-xl flex flex-col justify-center items-center text-center border border-white/5">
            <div className="relative mb-4">
              <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full"></div>
              <p className="font-headline text-7xl font-black text-on-surface relative">{details.rating}</p>
            </div>
            <ReviewStars rating={details.rating} />
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              Based on {details.totalReviews}+ Reviews
            </p>
          </div>
          
          {/* Hours Tile */}
          <div className="col-span-4 md:col-span-6 bg-surface-container p-8 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="font-headline text-lg font-bold mb-4 flex items-center gap-2 uppercase tracking-tight">
                <Clock className="text-primary" />
                Opening Hours
              </h4>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                {Object.entries(details.hours).map(([day, hours]) => (
                  <li key={day} className="flex justify-between">
                    <span>{day}</span> 
                    <span className={day === 'Sunday' ? 'text-primary font-bold' : 'text-on-surface'}>
                      {hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-headline text-lg font-bold mb-4 uppercase tracking-tight">Features</h4>
              {details.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          <button className="py-4 bg-primary text-on-primary-container font-black rounded-2xl uppercase tracking-widest text-xs active:scale-95 transition-transform">
            Book Table
          </button>
          <button className="py-4 bg-surface-highest text-white font-black rounded-2xl uppercase tracking-widest text-xs border border-white/5 active:scale-95 transition-transform">
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
}
