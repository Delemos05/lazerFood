import { useState } from 'react';
import { Venue } from '../types';

export function useAppState() {
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleVenueSelect = (venue: Venue) => {
    setSelectedVenue(venue);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeVenueDetails = () => {
    setSelectedVenue(null);
  };

  return {
    activeTab,
    selectedVenue,
    isMenuOpen,
    handleVenueSelect,
    handleTabChange,
    toggleMenu,
    closeVenueDetails,
  };
}
