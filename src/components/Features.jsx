import React from 'react';
import { Leaf, ShieldCheck, RefreshCw, Sparkles, Heart, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Features = () => {
  const { t } = useLanguage();
  
  const items = [
    {
      icon: <Leaf size={32} />,
      title: t('features.item1.title'),
      text: t('features.item1.text')
    },
    {
      icon: <Heart size={32} />,
      title: t('features.item2.title'),
      text: t('features.item2.text')
    },
    {
      icon: <RefreshCw size={32} />,
      title: t('features.item3.title'),
      text: t('features.item3.text')
    },
    {
      icon: <Zap size={32} />,
      title: t('features.item4.title'),
      text: t('features.item4.text')
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-2"
          >
            <Sparkles size={14} className="fill-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t('nav.benefits')}</span>
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-black text-secondary uppercase tracking-tight">
            {t('features.title')}
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-10 rounded-[3rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                {item.icon}
              </div>
              <h3 className="text-xl font-black text-secondary mb-4 uppercase tracking-tight">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
