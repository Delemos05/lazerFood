import { Ticket, Clock, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Order {
  id: number;
  name: string;
  date: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  price: string;
  icon: string;
}

const orders: Order[] = [
  { id: 1, name: 'Skyline Luanda', date: '24 Mar, 20:30', status: 'Confirmed', price: '45.000 Kz', icon: 'Rooftop' },
  { id: 2, name: 'Napoletana Hub', date: '22 Mar, 19:15', status: 'Completed', price: '12.500 Kz', icon: 'Pizza' },
  { id: 3, name: 'Vibe Bar', date: '18 Mar, 22:00', status: 'Cancelled', price: '0 Kz', icon: 'Cocktail' },
];

const statusColors = {
  Confirmed: 'text-green-400 bg-green-400/10',
  Completed: 'text-blue-400 bg-blue-400/10',
  Cancelled: 'text-red-400 bg-red-400/10',
};

const statusTranslations = {
  Confirmed: 'confirmed',
  Completed: 'completed', 
  Cancelled: 'cancelled',
};

export default function OrdersView() {
  const { t } = useLanguage();
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-primary-neon font-bold text-[10px] uppercase tracking-[0.2em]">{t('yourActivity')}</span>
          <h2 className="font-headline text-3xl font-bold">{t('recentOrders')}</h2>
        </div>
      </div>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-surface-low border border-white/5 p-6 rounded-3xl flex items-center justify-between group hover:bg-surface-high transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-surface-highest flex items-center justify-center text-primary-neon">
                <Ticket size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{order.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Clock size={14} />
                  <span>{order.date}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-bold text-lg">{order.price}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${statusColors[order.status]}`}>
                  {t(statusTranslations[order.status])}
                </span>
              </div>
              <ChevronLeft className="rotate-180 text-gray-400 group-hover:text-primary-neon transition-colors" size={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
