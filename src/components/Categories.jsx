import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { categories } from '../data';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Categories = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 text-primary mb-2"
          >
            <div className="w-12 h-[2px] bg-primary/20"></div>
            <h2 className="text-4xl lg:text-5xl font-black text-secondary uppercase tracking-tighter">
              {lang === 'RU' ? 'НАША' : 'БІЗДІҢ'} <span className="text-primary italic">{lang === 'RU' ? 'ПРОДУКЦИЯ' : 'ӨНІМДЕРІМІЗ'}</span>
            </h2>
            <div className="w-12 h-[2px] bg-primary/20"></div>
          </motion.div>
          <p className="text-gray-400 text-lg font-medium">Эффективность натуральных компонентов для идеальной чистоты</p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative flex flex-col h-full"
            >
              <div className={`relative aspect-[4/5] rounded-[3rem] p-8 overflow-hidden transition-all duration-700 bg-gray-50 border border-gray-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)]`}>
                {/* Background Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-b from-transparent to-primary/5`}></div>
                
                {/* Image Container */}
                <div className="relative z-10 h-3/5 flex items-center justify-center">
                   <img 
                     src={cat.image} 
                     alt={cat.title} 
                     className="w-full h-full object-contain p-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-700 drop-shadow-xl"
                   />
                </div>

                {/* Text Content */}
                <div className="relative z-10 h-2/5 flex flex-col justify-end space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-secondary uppercase leading-none tracking-tight">
                      {lang === 'RU' ? cat.title : (cat.titleKz || cat.title)}
                    </h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>
                  
                  <Link 
                    to="/catalog" 
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-500 shadow-lg ${idx % 2 === 0 ? 'bg-blue-400' : 'bg-primary'} group-hover:scale-110 group-hover:rotate-12`}
                  >
                    <ArrowRight size={24} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Feature Bar from screenshot */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-50">
           {[
             { label: "БЫСТРАЯ ДОСТАВКА", sub: "По всему Казахстану" },
             { label: "КАЧЕСТВО ГАРАНТИРУЕМ", sub: "Сертифицированная продукция" },
             { label: "ПОДДЕРЖКА 24/7", sub: "Мы всегда на связи" },
           ].map((item, i) => (
             <div key={i} className="flex items-center gap-5 justify-center md:justify-start">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-primary shadow-sm">
                   <Sparkles size={24} />
                </div>
                <div className="flex flex-col">
                   <span className="text-[11px] font-black text-secondary uppercase tracking-widest">{item.label}</span>
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.sub}</span>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
