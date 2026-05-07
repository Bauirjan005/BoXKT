import React from 'react';
import { Star, Quote, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const { t, lang } = useLanguage();

  const reviews = [
    {
      text: t('testimonials.rev1.text'),
      author: t('testimonials.rev1.author'),
      role: t('testimonials.rev1.role'),
      stars: 5
    },
    {
      text: t('testimonials.rev2.text'),
      author: t('testimonials.rev2.author'),
      role: t('testimonials.rev2.role'),
      stars: 5
    },
    {
      text: t('testimonials.rev3.text'),
      author: t('testimonials.rev3.author'),
      role: t('testimonials.rev3.role'),
      stars: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-gray-50/50 overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-2"
          >
            <MessageCircle size={14} className="fill-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{lang === 'RU' ? 'Отзывы' : 'Пікірлер'}</span>
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-black text-secondary uppercase tracking-tight">
            {t('testimonials.title')}
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 lg:p-10 rounded-[3rem] shadow-xl border border-gray-100 flex flex-col relative group hover:-translate-y-2 transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 text-primary/10 w-16 h-16 -z-0 group-hover:scale-110 transition-transform" />
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(rev.stars)].map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-500 font-medium leading-relaxed mb-8 italic relative z-10 text-sm lg:text-base">
                "{rev.text}"
              </p>

              <div className="mt-auto flex items-center gap-4 relative z-10 pt-6 border-t border-gray-50">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-black uppercase shadow-inner shrink-0">
                  {rev.author[0]}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-black text-secondary uppercase tracking-tight truncate">{rev.author}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest truncate">{rev.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <a href="#contact" className="btn-primary py-5 px-10 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 flex items-center gap-3 group">
             {lang === 'RU' ? 'ОСТАВИТЬ ОТЗЫВ' : 'ПІКІР ҚАЛДЫРУ'}
             <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
