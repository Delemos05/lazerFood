import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { TRENDING_VENUES } from '../constants';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-surface-container rounded-3xl border border-white/10 p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline text-xl font-bold text-white">{title}</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-surface-high flex items-center justify-center hover:bg-surface-highest transition-colors"
              >
                <X size={18} className="text-gray-400" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function FavoriteVenuesModal() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  // Mock favorite venues (using some from TRENDING_VENUES)
  const favoriteVenues = TRENDING_VENUES.slice(0, 3);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(true);
  };

  return (
    <>
      <div onClick={handleOpenModal} className="w-full flex items-center justify-between p-5 bg-surface-low border border-white/5 rounded-2xl group hover:bg-surface-high transition-colors cursor-pointer">
        <div className="flex items-center gap-4">
          <Heart size={20} className="text-primary-neon" />
          <span className="font-bold text-sm">Lugares Favoritos</span>
        </div>
        <ArrowRight size={16} className="text-gray-600 group-hover:text-primary-neon group-hover:translate-x-1 transition-all" />
      </div>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Lugares Favoritos">
          <div className="space-y-4">
            {favoriteVenues.map((venue) => (
              <div key={venue.id} className="bg-surface-high border border-white/5 rounded-xl overflow-hidden">
                <div className="relative h-32">
                  <img 
                    src={venue.image} 
                    alt={venue.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-primary-neon text-black px-2 py-1 rounded text-[10px] font-black">
                    {venue.rating} ★
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-headline font-bold text-white mb-1">{venue.name}</h3>
                  <p className="text-[10px] text-primary-neon font-bold uppercase tracking-widest mb-2">
                    {venue.category}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin size={12} />
                      <span>2.4 km</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>Aberto agora</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className={i < Math.floor(venue.rating) ? 'text-yellow-500 fill-current' : 'text-gray-600'} />
                      ))}
                    </div>
                    <button className="text-primary-neon text-xs font-bold hover:opacity-80 transition-opacity">
                      Ver detalhes
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {favoriteVenues.length === 0 && (
              <div className="text-center py-8">
                <Heart size={48} className="text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Você ainda não tem lugares favoritos</p>
                <p className="text-gray-500 text-sm mt-2">Explore e adicione seus restaurantes preferidos!</p>
              </div>
            )}
          </div>
        </Modal>
    </>
  );
}
