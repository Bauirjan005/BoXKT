import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, User, ArrowRight, Loader2, ShoppingCart, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Сәлеметсіз бе! Я ваш эксперт Qazyna. Таңдауға көмек керек пе? Мен осындамын! 🌾"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const { lang } = useLanguage();
  const scrollRef = useRef(null);

  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);
    setShowTooltip(false);

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `Ты — AI-консультант компании QAZYNA. Ты эксперт в национальных казахских подарках и премиальных боксах. Твой ответ должен быть ВСЕГДА в формате JSON.
              
              JSON Format:
              {
                "answer": "Advice for client",
                "product": {
                  "name": "Product Name",
                  "image": "/images/...",
                  "link": "/catalog?productId=ID"
                }
              }

              Products:
              1. Хан Орда Premium Box (ID 1, /images/image.png)
              2. Бабалар Аманаты / Намыс Box (ID 2, /images/image copy.png)
              3. Жібек Жолы / Саяхат Box (ID 3, /images/image copy 2.png)
              4. Сақ Мұрасы / Алтын Адам Box (ID 4, /images/image copy 3.png)
              5. Алаш Тағылымы / Ұлттық Парасат Box (ID 5, /images/image copy 4.png)
              6. Алашың Асыл Мұрасы / Жанға Жылу Box (ID 6, /images/image copy 5.png)
              
              Rules:
              - Short, helpful advice (max 3 sentences).
              - Always include a product if relevant.`
            },
            { role: "user", content: userMessage }
          ],
          response_format: { type: "json_object" },
          temperature: 0.5
        })
      });

      const data = await response.json();
      const parsed = JSON.parse(data.choices[0].message.content);

      setMessages(prev => [...prev, { role: 'bot', text: parsed.answer, product: parsed.product }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: lang === 'RU' ? "Ошибка сети. Попробуйте еще раз!" : "Байланыс қатесі. Қайта көріңіз!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[1000]">
      {/* Tooltip / Welcome Bubble */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            className="absolute bottom-20 right-0 w-64 bg-white p-4 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-primary/10 mb-2 pointer-events-none"
          >
             <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-primary/10 rotate-45"></div>
             <p className="text-[10px] font-black text-secondary uppercase tracking-widest leading-relaxed">
               {lang === 'RU' ? 'Таңдауға көмек керек пе? Мен осындамын! 🌾' : 'Таңдауға көмек керек пе? Мен осындамын! 🌾'}
             </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium FAB Button */}
      <motion.button
        onClick={() => { setIsOpen(!isOpen); setShowTooltip(false); }}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        className={`w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-primary to-[#C41E47] text-white rounded-[2rem] flex items-center justify-center shadow-[0_20px_40px_rgba(229,37,84,0.4)] relative border-4 border-white/20 backdrop-blur-sm group overflow-hidden`}
      >
        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
        {isOpen ? <X size={28} className="relative z-10" /> : (
          <div className="relative z-10">
             <Bot size={32} className="group-hover:rotate-12 transition-transform" />
             <div className="absolute -top-1 -right-1 flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-white"></span>
             </div>
          </div>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 100, x: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 100, x: 40 }}
            className="absolute bottom-24 lg:bottom-28 right-0 w-[350px] sm:w-[420px] h-[650px] bg-white rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.25)] border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-secondary p-8 text-white relative shrink-0">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-transparent"></div>
               <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-xl">
                        <Sparkles size={24} className="animate-pulse" />
                     </div>
                     <div>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em]">Qazyna Assistant</h3>
                        <p className="text-[9px] font-bold text-green-400 uppercase tracking-widest mt-0.5">В сети и готов помочь</p>
                     </div>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all"><X size={20} /></button>
               </div>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-grow overflow-y-auto p-8 space-y-8 bg-gray-50/50 custom-scrollbar">
               {messages.map((msg, i) => (
                 <motion.div 
                   initial={{ opacity: 0, x: msg.role === 'bot' ? -20 : 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   key={i} 
                   className={`flex flex-col ${msg.role === 'bot' ? 'items-start' : 'items-end'}`}
                 >
                   <div className={`max-w-[90%] p-5 rounded-3xl text-xs font-bold leading-relaxed shadow-sm ${
                     msg.role === 'bot' ? 'bg-white text-secondary border border-gray-100' : 'bg-primary text-white shadow-xl shadow-primary/20'
                   }`}>
                      {msg.text}
                   </div>
                   
                   {msg.product && (
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="mt-6 w-full max-w-[300px] bg-white rounded-[2.5rem] p-5 shadow-2xl border border-primary/5 hover:border-primary/20 transition-all group"
                     >
                        <div className="bg-gray-50/50 rounded-3xl p-4 mb-5 group-hover:bg-white transition-all">
                           <img src={msg.product.image} alt={msg.product.name} className="w-full h-40 object-contain drop-shadow-xl" />
                        </div>
                        <h4 className="text-[12px] font-black text-secondary uppercase tracking-tight mb-5 px-1">{msg.product.name}</h4>
                        <Link 
                          to={msg.product.link}
                          onClick={() => setIsOpen(false)}
                          className="w-full bg-secondary text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-primary transition-all duration-300 shadow-xl"
                        >
                           {lang === 'RU' ? 'ПОСМОТРЕТЬ ТОВАР' : 'ТАУАРДЫ КӨРУ'} <ArrowRight size={14} />
                        </Link>
                     </motion.div>
                   )}
                 </motion.div>
               ))}
               {isTyping && (
                 <div className="flex justify-start">
                    <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-3">
                       <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-100"></span>
                          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-200"></span>
                       </div>
                       <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Ассистент печатает...</span>
                    </div>
                 </div>
               )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-8 bg-white border-t border-gray-100 shrink-0">
               <div className="relative flex items-center">
                  <input 
                    type="text" 
                    placeholder={lang === 'RU' ? "Напишите ваш вопрос..." : "Сұрағыңызды жазыңыз..."}
                    className="w-full pl-8 pr-16 py-5 bg-gray-50 border-none rounded-3xl outline-none text-[12px] font-bold focus:ring-4 focus:ring-primary/5 transition-all"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <button type="submit" disabled={isTyping} className="absolute right-2 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-all">
                     <Send size={20} />
                  </button>
               </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIAssistant;
