/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STORIES, VIBES, TRENDING_VENUES, CATEGORIES } from './constants';
import { useAppState } from './hooks/useAppState';
import { useAuth } from './hooks/useAuth';
import { useTheme } from './contexts/ThemeContext';
import { AuthProvider } from './hooks/useAuth';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Stories from './components/Stories';
import Vibes from './components/Vibes';
import TrendingVenues from './components/TrendingVenues';
import MapView from './components/MapView';
import OrdersView from './components/OrdersView';
import ProfileView from './components/ProfileView';
import BottomNavigation from './components/BottomNavigation';
import ChatInterface from './components/ChatInterface';
import InteractiveMap from './components/InteractiveMap';
import VenueDetails from './components/VenueDetails';
import LoginScreen from './components/LoginScreen';
import AllVenuesPage from './components/AllVenuesPage';
import { Star, ChevronLeft, Share2, Heart, Clock, MapPin, Phone } from 'lucide-react';
import { Venue } from './types';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const { isAuthenticated } = useAuth();
  const {
    activeTab,
    selectedVenue,
    handleVenueSelect,
    handleTabChange,
    closeVenueDetails,
  } = useAppState();
  const { theme } = useTheme();
  
  // Estados para filtragem e pesquisa
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedVibe, setSelectedVibe] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [showAllVenues, setShowAllVenues] = useState(false);

  const handleProfileClick = () => {
    handleTabChange('profile');
  };

  const handleSeeAllClick = () => {
    setShowAllVenues(true);
  };

  const handleBackFromAllVenues = () => {
    setShowAllVenues(false);
  };

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatInterface />;
      case 'map':
        return <InteractiveMap />;
      case 'orders':
        return <OrdersView />;
      case 'profile':
        return <ProfileView />;
      default:
        if (showAllVenues) {
          return (
            <AllVenuesPage
              venues={TRENDING_VENUES}
              onVenueClick={handleVenueSelect}
              onBack={handleBackFromAllVenues}
            />
          );
        }
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <TrendingVenues 
              venues={TRENDING_VENUES} 
              onVenueClick={handleVenueSelect}
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              selectedVibe={selectedVibe}
              sortBy={sortBy}
              onCategoryChange={setSelectedCategory}
              onVibeChange={setSelectedVibe}
              onSortChange={setSortBy}
              onSeeAllClick={handleSeeAllClick}
            />
          </motion.div>
        );
    }
  };

  return (
    <div 
      className="min-h-screen selection:bg-primary-neon selection:text-black transition-all duration-300"
      style={{
        backgroundColor: theme === 'light' ? '#f8fafc' : '#0a0a0a',
        color: theme === 'light' ? '#0f172a' : '#f8fafc'
      }}
    >
      <Header 
        onProfileClick={handleProfileClick}
        onSearchChange={setSearchTerm}
        searchTerm={searchTerm}
      />

      {/* Stories Section */}
      {activeTab === 'discover' && (
        <div className="px-6 pt-2 pb-2">
          <Stories stories={STORIES} />
        </div>
      )}

      {/* Vibes Section - Separado com fundo diferenciado */}
      {activeTab === 'discover' && (
        <div 
          className="px-6 py-4 transition-all duration-300"
          style={{
            backgroundColor: theme === 'light' ? '#ffffff' : '#111111',
            borderTop: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.08)',
            borderBottom: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <Vibes vibes={VIBES} />
        </div>
      )}

      <main className={`pb-32 px-6 max-w-5xl mx-auto ${activeTab === 'discover' ? 'pt-4' : 'pt-24'}`}>
        {renderContent()}
      </main>

      {/* Detail View Overlay */}
      <AnimatePresence>
        {selectedVenue && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-[100] overflow-y-auto transition-all duration-300"
            style={{
              backgroundColor: theme === 'light' ? '#f8fafc' : '#0a0a0a'
            }}
          >
            <VenueDetails 
              venue={selectedVenue}
              onClose={closeVenueDetails}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );
}

function InfoChip({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-2 bg-surface-highest px-4 py-2 rounded-xl border border-white/5 whitespace-nowrap">
      <span className="text-primary-neon">{icon}</span>
      <span className="text-xs font-bold text-gray-300">{label}</span>
    </div>
  );
}
