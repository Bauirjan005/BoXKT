import React from 'react';
import { Leaf, ShieldCheck, Droplet, Zap, CheckCircle2, Globe, Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const About = () => {
  const { lang, t } = useLanguage();

  const features = [
    {
      icon: <Leaf size={24} />,
      title: t('features.item1.title'),
      desc: t('features.item1.text')
    },
    {
      icon: <Heart size={24} />,
      title: t('features.item2.title'),
      desc: t('features.item2.text')
    },
    {
      icon: <Zap size={24} />,
      title: t('features.item3.title'),
      desc: t('features.item3.text')
    },
    {
      icon: <Droplet size={24} />,
      title: t('features.item4.title'),
      desc: t('features.item4.text')
    }
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* LEFT: IMAGE CONTENT (GLOBE) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[4rem] overflow-hidden group">
               <img 
                 src="/images/about_globe.png" 
                 alt="Eco Globe" 
                 className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000 ease-out drop-shadow-2xl" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent"></div>
            </div>
            
            {/* Floating Accents */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-[80px] -z-10 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-400/5 rounded-full blur-[100px] -z-10"></div>
          </motion.div>

          {/* RIGHT: TEXT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 text-primary rounded-full text-[11px] font-black uppercase tracking-[0.2em]"
              >
                <Sparkles size={14} className="fill-primary" />
                {t('about.badge')}
              </motion.div>
              
              <h2 className="text-4xl lg:text-6xl font-black text-secondary uppercase tracking-tighter leading-[0.95]">
                {t('about.title')} <br />
                <span className="text-primary italic">{t('about.titleColor')}</span>
              </h2>
              
              <p className="text-gray-500 text-lg lg:text-xl leading-relaxed font-medium">
                {t('about.desc')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm border border-gray-100 group-hover:border-primary shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1 pt-1">
                    <h4 className="text-[11px] font-black text-secondary uppercase tracking-widest">{item.title}</h4>
                    <p className="text-xs text-gray-400 font-bold leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <button className="btn-primary py-6 px-12 text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/20 flex items-center gap-3 group">
                {t('about.btn')}
                <CheckCircle2 size={20} className="group-hover:scale-110 transition-transform" />
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
