import React from 'react';
import { Award, ShieldCheck, Gem, Gift, Heart, Sparkles, Camera, Video } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contactInfo } from '../data';
import { motion } from 'framer-motion';

const About = () => {
  const { lang, t } = useLanguage();



  return (
    <section id="about" className="py-24 lg:py-32 bg-white overflow-hidden scroll-mt-20">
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
                 src="/images/image_copy_7.png" 
                 alt="Ұлттық мұра" 
                 className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000 ease-out drop-shadow-2xl" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent"></div>
            </div>
            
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
                <span className="text-gradient italic">{t('about.titleColor')}</span>
              </h2>
              
              <p className="text-gray-500 text-lg lg:text-xl leading-relaxed font-medium">
                {t('about.desc')}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100"
            >
              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                {lang === 'RU' 
                  ? "Каждое изделие Qazyna — это дань уважения богатой культуре и истории кочевников. Мы объединяем древние традиции с современной эстетикой, чтобы вы могли дарить не просто вещи, а глубокий смысл, национальный колорит, статус и память, передающуюся из поколения в поколение." 
                  : "Әрбір Qazyna бұйымы — көшпенділердің бай мәдениеті мен тарихына деген үлкен құрмет. Біз ежелгі дәстүрлерді заманауи эстетикамен ұштастырамыз, сіз жай ғана зат емес, терең мағына, ұлттық нақыш, мәртебе және ұрпақтан ұрпаққа берілетін естелік сыйлай алуыңыз үшін."}
              </p>
            </motion.div>

            {/* Social Buttons in About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-8 flex flex-wrap gap-4"
            >
              <a 
                href={contactInfo.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-secondary text-white py-4 px-8 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-primary transition-all duration-300 hover:scale-[1.05]"
              >
                <Camera size={18} />
                {lang === 'RU' ? 'Наш Instagram' : 'Біздің Instagram'}
              </a>
              <a 
                href={contactInfo.tiktok} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-2 border-secondary text-secondary py-4 px-8 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all duration-300 hover:scale-[1.05]"
              >
                <Video size={18} />
                {lang === 'RU' ? 'Наш TikTok' : 'Біздің TikTok'}
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
