import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Zap, Trophy, Star, ArrowRight, Clock } from 'lucide-react';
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

interface Reward {
  id: string;
  title: string;
  description: string;
  points: number;
  icon: React.ReactNode;
  available: boolean;
}

export default function RewardsModal() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  
  const userPoints = user?.stats?.totalOrders * 10 || 470; // 10 points per order
  const userTier = userPoints >= 500 ? 'Gold' : userPoints >= 200 ? 'Silver' : 'Bronze';

  const rewards: Reward[] = [
    {
      id: '1',
      title: '10% de Desconto',
      description: 'Desconto de 10% na próxima compra',
      points: 100,
      icon: <Gift size={20} />,
      available: userPoints >= 100
    },
    {
      id: '2',
      title: 'Bebida Grátis',
      description: 'Bebida gratuita em qualquer restaurante parceiro',
      points: 200,
      icon: <Zap size={20} />,
      available: userPoints >= 200
    },
    {
      id: '3',
      title: 'Delivery Grátis',
      description: 'Taxa de entrega gratuita por 1 mês',
      points: 300,
      icon: <Trophy size={20} />,
      available: userPoints >= 300
    },
    {
      id: '4',
      title: 'Jantar Exclusivo',
      description: 'Jantar para 2 pessoas em restaurante premium',
      points: 1000,
      icon: <Star size={20} />,
      available: userPoints >= 1000
    }
  ];

  const handleOpenModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(true);
  };

  return (
    <>
      <div onClick={handleOpenModal} className="w-full flex items-center justify-between p-5 bg-surface-low border border-white/5 rounded-2xl group hover:bg-surface-high transition-colors cursor-pointer">
        <div className="flex items-center gap-4">
          <Star size={20} className="text-primary-neon" />
          <span className="font-bold text-sm">Programa de Recompensas</span>
        </div>
        <ArrowRight size={16} className="text-gray-600 group-hover:text-primary-neon group-hover:translate-x-1 transition-all" />
      </div>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Programa de Recompensas">
          <div className="space-y-6">
            {/* User Status */}
            <div className="bg-gradient-to-r from-primary-neon/20 to-purple-500/20 border border-primary-neon/30 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-primary-neon font-bold text-lg">{userPoints} Pontos</p>
                  <p className="text-gray-400 text-xs">Nível {userTier}</p>
                </div>
                <div className="w-12 h-12 bg-primary-neon rounded-full flex items-center justify-center">
                  <Trophy size={24} className="text-black" />
                </div>
              </div>
              <div className="w-full bg-surface-high rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary-neon to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((userPoints / 1000) * 100, 100)}%` }}
                />
              </div>
              <p className="text-gray-400 text-xs mt-2">
                {1000 - userPoints} pontos para o próximo nível
              </p>
            </div>

            {/* Available Rewards */}
            <div className="space-y-3">
              <h3 className="font-headline font-bold text-white">Recompensas Disponíveis</h3>
              {rewards.map((reward) => (
                <div 
                  key={reward.id}
                  className={`bg-surface-high border rounded-xl p-4 transition-all ${
                    reward.available 
                      ? 'border-primary-neon/30 hover:border-primary-neon' 
                      : 'border-white/5 opacity-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      reward.available ? 'bg-primary-neon/20' : 'bg-gray-600/20'
                    }`}>
                      <div className={reward.available ? 'text-primary-neon' : 'text-gray-600'}>
                        {reward.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white mb-1">{reward.title}</h4>
                      <p className="text-gray-400 text-sm mb-2">{reward.description}</p>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${
                          reward.available ? 'text-primary-neon' : 'text-gray-600'
                        }`}>
                          {reward.points} pontos
                        </span>
                        {reward.available ? (
                          <button className="bg-primary-neon text-black px-3 py-1 rounded-full text-[10px] font-bold hover:opacity-80 transition-opacity">
                            Resgatar
                          </button>
                        ) : (
                          <div className="flex items-center gap-1 text-gray-600 text-xs">
                            <Clock size={12} />
                            <span>Indisponível</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Points History */}
            <div className="space-y-3">
              <h3 className="font-headline font-bold text-white">Histórico Recente</h3>
              <div className="space-y-2">
                <div className="bg-surface-high border border-white/5 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white text-sm">Pedido #1234</p>
                      <p className="text-gray-400 text-xs">Shinjuku Neon Grill</p>
                    </div>
                    <span className="text-primary-neon font-bold text-sm">+10 pts</span>
                  </div>
                </div>
                <div className="bg-surface-high border border-white/5 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white text-sm">Resgate: 10% Desconto</p>
                      <p className="text-gray-400 text-xs">Pulse Bar</p>
                    </div>
                    <span className="text-red-500 font-bold text-sm">-100 pts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
    </>
  );
}
