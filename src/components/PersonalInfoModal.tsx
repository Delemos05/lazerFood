import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, MapPin, Calendar, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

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

export default function PersonalInfoModal() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(true);
  };

  return (
    <>
      <div onClick={handleOpenModal} className="w-full flex items-center justify-between p-5 bg-surface-low border border-white/5 rounded-2xl group hover:bg-surface-high transition-colors cursor-pointer">
        <div className="flex items-center gap-4">
          <User size={20} className="text-primary-neon" />
          <span className="font-bold text-sm">Informações Pessoais</span>
        </div>
        <ArrowRight size={16} className="text-gray-600 group-hover:text-primary-neon group-hover:translate-x-1 transition-all" />
      </div>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Informações Pessoais">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nome Completo</label>
              <div className="flex items-center gap-3 bg-surface-high border border-white/5 rounded-xl p-3">
                <User size={18} className="text-primary-neon" />
                <span className="text-white">{user?.name || 'Não informado'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Email</label>
              <div className="flex items-center gap-3 bg-surface-high border border-white/5 rounded-xl p-3">
                <Mail size={18} className="text-primary-neon" />
                <span className="text-white">{user?.email || 'Não informado'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Telefone</label>
              <div className="flex items-center gap-3 bg-surface-high border border-white/5 rounded-xl p-3">
                <Phone size={18} className="text-primary-neon" />
                <span className="text-white">{user?.phone || 'Não informado'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Localização</label>
              <div className="flex items-center gap-3 bg-surface-high border border-white/5 rounded-xl p-3">
                <MapPin size={18} className="text-primary-neon" />
                <span className="text-white">{user?.profile?.location || 'Não informado'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Data de Nascimento</label>
              <div className="flex items-center gap-3 bg-surface-high border border-white/5 rounded-xl p-3">
                <Calendar size={18} className="text-primary-neon" />
                <span className="text-white">{user?.profile?.birthday || 'Não informado'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Membro Desde</label>
              <div className="flex items-center gap-3 bg-surface-high border border-white/5 rounded-xl p-3">
                <Calendar size={18} className="text-primary-neon" />
                <span className="text-white">{user?.profile?.memberSince || 'Não informado'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Bio</label>
              <div className="bg-surface-high border border-white/5 rounded-xl p-3">
                <p className="text-white text-sm leading-relaxed">
                  {user?.profile?.bio || 'Nenhuma bio informada'}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Preferências</label>
              <div className="space-y-2">
                <div className="bg-surface-high border border-white/5 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-primary-neon mb-1">Culinárias Favoritas</p>
                  <p className="text-white text-sm">
                    {user?.preferences?.favoriteCuisines?.join(', ') || 'Nenhuma'}
                  </p>
                </div>
                <div className="bg-surface-high border border-white/5 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-primary-neon mb-1">Faixa de Preço</p>
                  <p className="text-white text-sm">
                    {user?.preferences?.priceRange || 'Não informado'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Modal>
    </>
  );
}
