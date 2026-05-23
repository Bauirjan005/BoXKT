import React from 'react';
import { ArrowRight, ShoppingCart, Award, ShieldCheck, Zap, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Hero = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 lg:pt-32 pb-20 overflow-hidden bg-white">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[70%] h-full bg-gradient-to-l from-primary/5 via-blue-50/30 to-transparent -z-10 hidden lg:block"></div>
      <div className="absolute top-[10%] right-[5%] w-[40%] h-[60%] hero-glow bg-primary/20 rounded-full blur-[150px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-[10%] left-[5%] w-[30%] h-[40%] hero-glow bg-blue-400/20 rounded-full blur-[120px] -z-10"></div>
      
      {/* Floating Bubbles Decoration */}
      <div className="absolute top-[20%] right-[40%] w-8 h-8 bg-white/40 border border-white/60 rounded-full blur-[2px] animate-float delay-75 hidden lg:block"></div>
      <div className="absolute top-[60%] right-[10%] w-12 h-12 bg-white/40 border border-white/60 rounded-full blur-[3px] animate-float-slow hidden lg:block"></div>
      <div className="absolute bottom-[30%] right-[35%] w-6 h-6 bg-white/40 border border-white/60 rounded-full blur-[1px] animate-float delay-150 hidden lg:block"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* LEFT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-10 text-center lg:text-left relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary/10 text-primary rounded-full shadow-sm border border-primary/5"
            >
              <Award size={16} className="animate-spin-slow" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em]">{t('hero.badge')}</span>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-5xl lg:text-8xl font-black text-secondary leading-[0.95] tracking-tighter">
                {t('hero.title')} <br />
                <span className="text-gradient italic relative">
                  {t('hero.titleColor')}
                  <div className="absolute -bottom-3 left-0 w-full h-3 bg-primary/10 rounded-full -rotate-1"></div>
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                {t('hero.desc')}
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-6 pt-4"
            >
              <Link to="/catalog" className="btn-primary py-6 px-12 text-sm font-black uppercase tracking-widest shadow-[0_25px_50px_rgba(229,37,84,0.35)] group w-full sm:w-auto flex items-center justify-center gap-3">
                {t('hero.btn')}
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </Link>
              
              <div className="flex flex-col items-center sm:items-start gap-2">
                <div className="flex -space-x-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-lg hover:z-20 transition-all cursor-pointer">
                      <img src={`https://i.pravatar.cc/150?img=${i+30}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-white bg-primary text-white flex items-center justify-center text-[10px] font-black shadow-lg">
                    +1K
                  </div>
                </div>
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">1000+ довольных клиентов</span>
              </div>
            </motion.div>

            {/* QUICK STATS / BENEFITS GRID */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-12 border-t border-gray-50"
            >
              {[
                { icon: <ShieldCheck className="text-primary" />, label: lang === 'RU' ? "ЖОҒАРЫ САПА КЕПІЛДІГІ" : "ЖОҒАРЫ САПА КЕПІЛДІГІ" },
                { icon: <Zap className="text-primary" />, label: lang === 'RU' ? "ЕРЕКШЕ ДИЗАЙН" : "ЕРЕКШЕ ДИЗАЙН" },
                { icon: <Star className="text-primary" />, label: lang === 'RU' ? "ЖЫЛДАМ ЖЕТКІЗУ" : "ЖЫЛДАМ ЖЕТКІЗУ" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-default">
                  <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-black uppercase text-gray-400 tracking-wider group-hover:text-secondary transition-colors">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT IMAGE CONTENT (COMPOSITION) */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10 w-full max-w-[650px] mx-auto group"
            >
              {/* Floating "99% Eco" Badge */}
              <motion.div 
                animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -right-12 w-40 h-40 bg-white rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] p-8 z-30 hidden sm:flex flex-col items-center justify-center text-center border border-gray-50/50 backdrop-blur-xl"
              >
                <div className="w-full h-full bg-primary/5 rounded-[2.5rem] flex flex-col items-center justify-center text-primary relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 to-transparent"></div>
                  <span className="text-4xl font-black relative z-10 tracking-tighter">100%</span>
                  <span className="text-[10px] font-black uppercase tracking-widest relative z-10 leading-tight">Отандық өнім</span>
                </div>
              </motion.div>

              {/* Composition Image */}
              <div className="relative group">
                <img 
                  src="/images/image_copy_6.png" 
                  alt="Qazyna Premium Gift" 
                  className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] object-contain p-4 lg:p-0 group-hover:scale-105 transition-transform duration-700 ease-in-out relative z-10 rounded-[3rem]"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-primary/10 via-blue-400/5 to-primary/10 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
              </div>

              {/* Floating "Bez Khimii" Badge */}
              <div className="absolute bottom-10 -left-10 z-20 px-6 py-4 bg-white/90 backdrop-blur-md rounded-[2rem] shadow-2xl border border-white/50 hidden sm:flex items-center gap-4 animate-float">
                 <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <CheckCircle size={24} />
                 </div>
                 <div className="flex flex-col">
                    <span className="text-xs font-black text-secondary uppercase tracking-tight">{lang === 'RU' ? 'САПА КЕПІЛДІГІ' : 'САПА КЕПІЛДІГІ'}</span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{lang === 'RU' ? '100% Отандық өнім' : '100% Отандық өнім'}</span>
                 </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
