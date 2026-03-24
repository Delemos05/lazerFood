import React, { useState, useRef, useEffect } from 'react';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  recommendation?: VenueRecommendation;
}

export interface VenueRecommendation {
  name: string;
  category: string;
  rating: number;
  image: string;
  description: string;
  distance: string;
  price: string;
  tags: string[];
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Olá! Sou seu assistente culinário em Luanda. Estou aqui para ajudar você encontrar o lugar perfeito para qualquer ocasião. O que você está procurando hoje?",
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage: string): Promise<Message> => {
    // Simulação de resposta da IA - em produção, usar Gemini API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const responses = [
      {
        text: "Excelente escolha! Luanda tem esplanadas incríveis com vista para a baía. Recomendo o Lookal Ocean Club na Ilha. Tem uma área externa fantástica, aceita pagamentos em Kwanzas e o ambiente é perfeito para o pôr-do-sol.",
        recommendation: {
          name: "Lookal Ocean Club",
          category: "Lounge & Grill",
          rating: 4.8,
          image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
          description: "Esplanada premium com vista para a baía de Luanda",
          distance: "8.5 km",
          price: "$$$",
          tags: ["Outdoor Seating", "KZ Accepted", "Sunset View"]
        }
      },
      {
        text: "Para uma experiência romântica, sugiro o Lumière no centro da cidade. Eles têm uma decoração intimista, música ambiente suave e um menu degustação excepcional. Perfeito para ocasiões especiais!",
        recommendation: {
          name: "Lumière",
          category: "Fine Dining",
          rating: 4.9,
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
          description: "Restaurante romântico com menu degustação",
          distance: "2.1 km",
          price: "$$$$",
          tags: ["Romantic", "Tasting Menu", "Wine Pairing"]
        }
      },
      {
        text: "Se você busca algo rápido e delicioso, o Napoletana Hub é a melhor escolha para pizza autêntica. Forno a lenha, ingredientes importados e uma atmosfera vibrante. Preços justos em Kwanzas!",
        recommendation: {
          name: "Napoletana Hub",
          category: "Quick Bite",
          rating: 4.7,
          image: "https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?auto=format&fit=crop&w=800&q=80",
          description: "Pizza napolitana autêntica em forno a lenha",
          distance: "1.2 km",
          price: "$$",
          tags: ["Wood Fire", "Quick Service", "KZ Accepted"]
        }
      }
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return {
      id: Date.now().toString(),
      text: randomResponse.text,
      sender: 'ai' as const,
      timestamp: new Date(),
      recommendation: randomResponse.recommendation,
    };
  };

  const sendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const aiResponse = await generateAIResponse(inputValue);
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('Error generating AI response:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return {
    messages,
    inputValue,
    setInputValue,
    isTyping,
    sendMessage,
    handleKeyPress,
    messagesEndRef,
  };
}
