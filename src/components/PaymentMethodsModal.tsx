import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Plus, Ticket, ArrowRight, Trash2, Check } from 'lucide-react';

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

interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'multicaixa';
  last4: string;
  brand: string;
  isDefault: boolean;
  expiryDate?: string;
}

export default function PaymentMethodsModal() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [paymentMethods, setPaymentMethods] = React.useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'credit',
      last4: '4242',
      brand: 'Visa',
      isDefault: true,
      expiryDate: '12/25'
    },
    {
      id: '2', 
      type: 'multicaixa',
      last4: '8765',
      brand: 'Multicaixa',
      isDefault: false
    }
  ]);

  const setDefault = (id: string) => {
    setPaymentMethods(methods => 
      methods.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
  };

  const removeMethod = (id: string) => {
    setPaymentMethods(methods => methods.filter(method => method.id !== id));
  };

  const handleOpenModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(true);
  };

  return (
    <>
      <div onClick={handleOpenModal} className="w-full flex items-center justify-between p-5 bg-surface-low border border-white/5 rounded-2xl group hover:bg-surface-high transition-colors cursor-pointer">
        <div className="flex items-center gap-4">
          <Ticket size={20} className="text-primary-neon" />
          <span className="font-bold text-sm">Métodos de Pagamento</span>
        </div>
        <ArrowRight size={16} className="text-gray-600 group-hover:text-primary-neon group-hover:translate-x-1 transition-all" />
      </div>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Métodos de Pagamento">
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="bg-surface-high border border-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-6 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center">
                      <CreditCard size={14} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{method.brand}</p>
                      <p className="text-gray-400 text-xs">•••• {method.last4}</p>
                    </div>
                  </div>
                  {method.isDefault && (
                    <div className="bg-primary-neon/10 text-primary-neon px-2 py-1 rounded text-[10px] font-bold">
                      Padrão
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    {method.expiryDate && <span>Validade: {method.expiryDate}</span>}
                    <span>•</span>
                    <span>{method.type === 'multicaixa' ? 'Multicaixa' : 'Cartão'}</span>
                  </div>
                  <div className="flex gap-2">
                    {!method.isDefault && (
                      <button
                        onClick={() => setDefault(method.id)}
                        className="text-primary-neon text-xs hover:opacity-80 transition-opacity"
                      >
                        Definir padrão
                      </button>
                    )}
                    <button
                      onClick={() => removeMethod(method.id)}
                      className="text-red-500 hover:opacity-80 transition-opacity"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button className="w-full bg-surface-high border border-white/5 rounded-xl p-4 flex items-center justify-center gap-2 hover:bg-surface-highest transition-colors">
              <Plus size={18} className="text-primary-neon" />
              <span className="text-primary-neon font-medium">Adicionar Novo Método</span>
            </button>
          </div>
        </Modal>
    </>
  );
}
