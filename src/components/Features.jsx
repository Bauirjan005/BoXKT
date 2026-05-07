import React from 'react';
import { Leaf, ShieldCheck, RefreshCw, Sparkles, Heart, Zap, Globe, Droplet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Features = () => {
  const { t } = useLanguage();
  
  const items = [
    {
      icon: <Leaf size={32} />,
      title: t('features.item1.title'),
      text: t('features.item1.text'),
      color: "from-green-500/20 to-emerald-500/0"
    },
    {
      icon: <Heart size={32} />,
      title: t('features.item2.title'),
      text: t('features.item2.text'),
      color: "from-primary/20 to-rose-500/0"
    },
    {
      icon: <RefreshCw size={32} />,
      title: t('features.item3.title'),
      text: t('features.item3.text'),
      color: "from-blue-500/20 to-sky-500/0"
    },
    {
      icon: <Droplet size={32} />,
      title: t('features.item4.title'),
      text: t('features.item4.text'),
      color: "from-cyan-500/20 to-blue-500/0"
    }
  ];

  return (
    <section id="benefits" className="py-32 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] -z-0"></div>
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] -z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-2"
          >
            <Sparkles size={14} className="fill-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t('nav.benefits')}</span>
          </motion.div>
          <h2 className="text-5xl lg:text-7xl font-black text-secondary uppercase tracking-tighter leading-none">
            {t('features.title')}
          </h2>
          <div className="w-32 h-2.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-12 rounded-[4rem] bg-white border border-gray-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-700 hover:-translate-y-4 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-primary shadow-inner mb-10 group-hover:bg-primary group-hover:text-white group-hover:rotate-[15deg] transition-all duration-500 group-hover:shadow-xl group-hover:shadow-primary/20">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black text-secondary mb-6 uppercase tracking-tight leading-tight">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium group-hover:text-gray-600 transition-colors">{item.text}</p>
              </div>
              
              <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-10 group-hover:scale-150 transition-all duration-1000 text-primary">
                {item.icon}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
