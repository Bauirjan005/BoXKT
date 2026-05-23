import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import About from '../components/About';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const HomePage = () => {
  const { lang } = useLanguage();
  return (
    <main className="overflow-x-hidden">
      <Hero />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Categories />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
      >
        <FeaturedProducts />
      </motion.div>

      <section className="py-20 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-br from-primary via-transparent to-blue-500 rounded-full blur-[120px] animate-pulse-slow"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-none">
                ҰЛТТЫҚ <br />
                <span className="text-primary italic">ҚҰНДЫЛЫҚТАР</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                Біз жай ғана сыйлық емес, Ұлы Даланың рухы мен шежіресін тірілтетін бірегей жәдігерлер жасаймыз. Әрбір бокс — тарихқа деген құрмет пен жоғары талғамның белгісі.
              </p>
              <div className="flex flex-wrap gap-10 pt-4">
                {[
                  { val: '100%', label: lang === 'RU' ? 'Отандық өнім' : 'Отандық өнім' },
                  { val: '150+', label: lang === 'RU' ? 'Товаров' : 'Тауарлар' },
                  { val: 'VIP', label: lang === 'RU' ? 'Качество' : 'Сапа' },
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="text-4xl font-black text-white">{stat.val}</div>
                    <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
              <img 
                src="/images/image_copy_7.png" 
                alt="QAZYNA Box" 
                className="w-full h-auto drop-shadow-2xl animate-float rounded-full object-cover aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <About />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Features />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Testimonials />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Contact />
      </motion.div>
    </main>
  );
};

export default HomePage;
