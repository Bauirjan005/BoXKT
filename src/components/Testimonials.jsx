import React from 'react';
import { testimonials } from '../data';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="reviews" className="py-24 bg-gray-50/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-4"
          >
            <Star size={14} className="fill-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Рейтинг 4.9/5</span>
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-black text-secondary uppercase tracking-tight">
            {lang === 'RU' ? 'Отзывы наших' : 'Біздің клиенттердің'} <br />
            <span className="text-primary">{lang === 'RU' ? 'клиентов' : 'пікірлері'}</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <Quote size={24} />
              </div>
              
              <div className="flex gap-1 mb-8">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-gray-500 italic leading-relaxed mb-10 text-lg">
                "{lang === 'RU' ? item.text : (item.textKz || item.text)}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-50">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-blue-500/20 rounded-2xl flex items-center justify-center text-primary font-black text-xl shadow-inner">
                  {item.author[0]}
                </div>
                <div>
                  <h4 className="font-black text-secondary text-base">{item.author}</h4>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">{lang === 'RU' ? item.role : 'Тұрақты клиент'}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
