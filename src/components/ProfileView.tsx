import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { User, Heart, Ticket, Star, ArrowRight, LogOut } from 'lucide-react';
import PersonalInfoModal from './PersonalInfoModal';
import FavoriteVenuesModal from './FavoriteVenuesModal';
import PaymentMethodsModal from './PaymentMethodsModal';
import RewardsModal from './RewardsModal';

function ProfileLink({ icon, label, children }: { icon: React.ReactNode; label: string; children?: React.ReactNode }) {
  return (
    <div className="w-full flex items-center justify-between p-5 bg-surface-low border border-white/5 rounded-2xl group hover:bg-surface-high transition-colors cursor-pointer">
      <div className="flex items-center gap-4">
        <span className="text-primary-neon">{icon}</span>
        <span className="font-bold text-sm">{label}</span>
      </div>
      {children || <ArrowRight size={16} className="text-gray-600 group-hover:text-primary-neon group-hover:translate-x-1 transition-all" />}
    </div>
  );
}

export default function ProfileView() {
  const { user, logout } = useAuth();
  return (
    <div className="space-y-10">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-primary-neon p-1">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200'} 
              alt="Profile" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 bg-primary-neon text-black rounded-full flex items-center justify-center border-4 border-background">
            <Star size={16} fill="currentColor" />
          </button>
        </div>
        <div>
          <h2 className="font-headline text-2xl font-bold">{user?.name || 'Guest User'}</h2>
          <p className="text-gray-400 text-sm">{user?.profile?.bio || 'Discover amazing places with LazerFood'}</p>
          <p className="text-primary-neon text-xs uppercase tracking-widest mt-2">{user?.profile?.location || 'Luanda, Angola'}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-surface-low border border-white/5 p-4 rounded-2xl text-center">
          <p className="text-2xl font-headline font-bold text-primary-neon">{user?.stats?.reviews || 0}</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Reviews</p>
        </div>
        <div className="bg-surface-low border border-white/5 p-4 rounded-2xl text-center">
          <p className="text-2xl font-headline font-bold text-primary-neon">{user?.stats?.favoriteVenues || 0}</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Favorites</p>
        </div>
        <div className="bg-surface-low border border-white/5 p-4 rounded-2xl text-center">
          <p className="text-2xl font-headline font-bold text-primary-neon">{user?.stats?.totalOrders || 0}</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Orders</p>
        </div>
      </div>

      <div className="space-y-2">
        <PersonalInfoModal />
        <FavoriteVenuesModal />
        <PaymentMethodsModal />
        <RewardsModal />
        <button 
          onClick={logout}
          className="w-full flex items-center justify-between p-5 bg-red-500/10 border border-red-500/20 rounded-2xl group hover:bg-red-500/20 transition-colors"
        >
          <div className="flex items-center gap-4">
            <LogOut size={20} className="text-red-500" />
            <span className="font-bold text-sm text-red-500">Sair da Conta</span>
          </div>
          <ArrowRight size={16} className="text-red-500 group-hover:translate-x-1 transition-all" />
        </button>
      </div>
    </div>
  );
}
