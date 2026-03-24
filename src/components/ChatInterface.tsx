import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useChat, Message } from '../hooks/useChat';
import { Star, ArrowRight, Send, Circle, MoreHorizontal } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Message['recommendation'];
}

function RecommendationCard({ recommendation }: RecommendationCardProps) {
  if (!recommendation) return null;

  return (
    <div className="bg-surface-container-highest rounded-xl overflow-hidden shadow-2xl group cursor-pointer transition-transform duration-300 active:scale-95 border border-white/5">
      <div className="h-48 relative">
        <img 
          alt={recommendation.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          src={recommendation.image}
        />
        <div className="absolute top-4 right-4 bg-primary px-3 py-1 rounded-full text-[10px] font-black text-on-primary-fixed uppercase tracking-tighter">
          {recommendation.rating} ★
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
          <h3 className="font-headline text-xl font-bold text-white">{recommendation.name}</h3>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest">
            {recommendation.category}
          </p>
        </div>
      </div>
      <div className="p-4 flex justify-between items-center bg-surface-container-highest">
        <div className="flex gap-2">
          {recommendation.tags.map((tag, index) => (
            <span 
              key={index}
              className={`px-2 py-1 rounded text-[10px] font-bold ${
                tag === 'KZ Accepted' 
                  ? 'bg-secondary/10 text-secondary-dim' 
                  : 'bg-white/5 text-on-surface-variant'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-widest hover:opacity-80 transition-opacity">
          View Details
        </button>
      </div>
    </div>
  );
}

interface MessageBubbleProps {
  message: Message;
  key?: string;
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isAI = message.sender === 'ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 mb-6 ${isAI ? 'justify-start' : 'justify-end'}`}
    >
      {isAI && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <span className="text-on-primary-container font-bold text-sm">AI</span>
        </div>
      )}
      
      <div className={`max-w-[80%] ${isAI ? 'mr-12' : 'ml-12'}`}>
        <div
          className={`p-4 rounded-2xl ${
            isAI
              ? 'bg-surface-container text-on-surface'
              : 'bg-primary text-on-primary-container'
          }`}
        >
          <p className="text-sm leading-relaxed">{message.text}</p>
        </div>
        
        {message.recommendation && (
          <div className="mt-4">
            <RecommendationCard recommendation={message.recommendation} />
          </div>
        )}
      </div>

      {!isAI && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
          <span className="text-on-surface-variant text-xs">YOU</span>
        </div>
      )}
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start mr-12 gap-3 opacity-50">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
          <MoreHorizontal className="text-on-surface-variant text-xs" />
      </div>
      <div className="bg-surface-container p-4 rounded-2xl">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

export default function ChatInterface() {
  const {
    messages,
    inputValue,
    setInputValue,
    isTyping,
    sendMessage,
    handleKeyPress,
    messagesEndRef,
  } = useChat();

  return (
    <div className="fixed inset-0 bg-background flex flex-col">
      {/* Messages */}
      <main className="flex-1 pt-20 pb-32 px-6 overflow-y-auto no-scrollbar">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </AnimatePresence>
          
          {isTyping && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Chat Input */}
      <div className="fixed bottom-28 left-6 right-6 max-w-4xl mx-auto z-40">
        <div className="glass-morphism p-2 rounded-full border border-white/10 shadow-2xl flex items-center gap-2 group focus-within:ring-2 focus-within:ring-primary/30 transition-all duration-500">
          <button className="w-12 h-12 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
            <Circle size={24} />
          </button>
          <input
            className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-sm font-medium text-on-surface placeholder:text-on-surface-variant/50"
            placeholder="Tell me what you're craving..."
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            onClick={sendMessage}
            className="w-12 h-12 bg-gradient-to-tr from-primary to-primary-container text-on-primary-container rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
