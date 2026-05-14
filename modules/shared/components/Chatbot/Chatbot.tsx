"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { mockFeaturedProducts, Product } from "../../../home/mocks/Products.mock";
import Image from "next/image";
import Link from "next/link";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  products?: Product[];
}

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "bot",
      text: "¡Hola! Soy la asistente virtual de Mountain Care. ¿Tienes alguna duda sobre tu piel o nuestros productos? (Ej: 'tengo la piel seca', 'busco un exfoliante')."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const processUserMessage = (text: string) => {
    const lowerText = text.toLowerCase();
    let replyText = "No estoy segura de entender, pero te recomiendo explorar nuestro catálogo de productos naturales de Qawinca.";
    let recommendedProducts: Product[] = [];


    if (lowerText.includes("seca") || lowerText.includes("hidratar") || lowerText.includes("crema")) {
      replyText = "Para la piel seca o deshidratada, necesitas ingredientes que retengan la humedad. Te recomiendo mucho nuestra Crema Hidratante rica en Vitamina E.";
      recommendedProducts = mockFeaturedProducts.filter(p => p.tags.includes("Hidratación") || p.tags.includes("Piel Sensible"));
    } else if (lowerText.includes("grasa") || lowerText.includes("acne") || lowerText.includes("exfoliante") || lowerText.includes("puntos")) {
      replyText = "Para controlar la piel grasa y limpiar los poros en profundidad, un exfoliante suave es ideal. Aquí tienes una excelente opción natural:";
      recommendedProducts = mockFeaturedProducts.filter(p => p.tags.includes("Exfoliante") || p.tags.includes("Piel Grasa"));
    } else if (lowerText.includes("serum") || lowerText.includes("noche") || lowerText.includes("arrugas") || lowerText.includes("cansada")) {
      replyText = "Un buen sérum concentrado hará maravillas en tu rutina nocturna. Mira nuestro revitalizante:";
      recommendedProducts = mockFeaturedProducts.filter(p => p.tags.includes("Sérum"));
    } else if (lowerText.includes("hola") || lowerText.includes("buenas")) {
      replyText = "¡Hola de nuevo! ¿En qué puedo ayudarte hoy?";
    } else if (lowerText.includes("gracias")) {
      replyText = "¡A ti! Recuerda que todos nuestros productos son artesanales y ecológicos. 🌿";
    }

    return { replyText, recommendedProducts };
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const userMessage: ChatMessage = { id: Date.now().toString(), role: "user", text: userText };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);


    setTimeout(() => {
      const { replyText, recommendedProducts } = processUserMessage(userText);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: replyText,
        products: recommendedProducts.length > 0 ? recommendedProducts : undefined
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 md:bottom-6 right-4 md:right-6 w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-[0_0_20px_rgba(52,211,153,0.4)] flex items-center justify-center transition-all duration-300 z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 hover:scale-110'}`}
        aria-label="Abrir Chatbot"
      >
        <Bot className="w-6 h-6" />
      </button>

      {}
      <div className={`fixed bottom-[9rem] md:bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] md:h-[550px] max-h-[calc(100vh-10rem)] bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-500 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        
        {}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-white/5 bg-gray-50/50 dark:bg-white/5 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm">Mountain Care Bot</h3>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">EN LÍNEA</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
              <div className={`p-3 rounded-2xl text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-br-sm' 
                  : 'bg-gray-100 dark:bg-[#0D0D0D] text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-white/5 rounded-bl-sm'
              }`}>
                {msg.text}
              </div>
              
              {}
              {msg.products && (
                <div className="flex flex-col gap-2 mt-2 w-full">
                  {msg.products.map(p => (
                    <Link href="/productos" key={p.id} onClick={() => setIsOpen(false)}>
                      <div className="bg-white dark:bg-[#161616] border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-3 flex gap-3 items-center shadow-md hover:border-emerald-400 dark:hover:border-emerald-500 transition-all group">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-[#0D0D0D] rounded-lg flex-shrink-0 relative overflow-hidden">
                          <Image 
                            src={p.imageUrl} 
                            alt={p.name}
                            fill
                            sizes="48px"
                            className="object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm text-gray-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{p.name}</p>
                          <p className="font-mono text-xs text-amber-600 dark:text-amber-400">S/ {p.price.toFixed(2)}</p>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="self-start bg-gray-100 dark:bg-[#0D0D0D] border border-gray-200 dark:border-white/5 rounded-2xl rounded-bl-sm p-3 shadow-sm flex gap-1">
              <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {}
        <div className="p-4 bg-white dark:bg-[#161616] border-t border-gray-200 dark:border-white/5 rounded-b-2xl">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe un mensaje..."
              className="flex-1 bg-gray-100 dark:bg-[#0D0D0D] border border-transparent dark:border-white/10 text-gray-900 dark:text-white rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="w-10 h-10 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-300 dark:disabled:bg-white/10 text-white rounded-full flex items-center justify-center transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4 ml-[-2px]" />
            </button>
          </form>
        </div>

      </div>
    </>
  );
};
